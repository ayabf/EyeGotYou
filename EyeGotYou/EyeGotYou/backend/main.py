from __future__ import annotations

import io
import os
import base64
from pathlib import Path

import torch
import torch.nn.functional as F
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from transformers import (
    BlipForConditionalGeneration,
    BlipProcessor,
    CLIPModel,
    CLIPProcessor,
)

try:
    from ultralytics import YOLO
except Exception:  # noqa: BLE001 - optional dependency
    YOLO = None  # type: ignore[assignment]

try:
    from diffusers import StableDiffusionPipeline
except Exception:  # noqa: BLE001 - optional dependency
    StableDiffusionPipeline = None  # type: ignore[assignment]

# NOTE:
# - The /caption endpoint intentionally loads ONLY the local BLIP model stored in ./model
# - A separate /detect endpoint (BO2) uses YOLO via Ultralytics
# - A /landmark endpoint (BO3) uses CLIP for landmark recognition
# - A /segment endpoint (BO4) uses DeepLabV3 for scene segmentation
# - A /generate endpoint (BO5) uses Stable Diffusion for image generation

APP_ORIGINS = [
    "http://localhost:5173",
]

# Project root = parent of /backend
MODEL_DIR = Path(__file__).resolve().parents[1] / "model"

app = FastAPI(title="EyeGotYou - BLIP Caption API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=APP_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_processor: BlipProcessor | None = None
_model: BlipForConditionalGeneration | None = None
_device: torch.device | None = None

_yolo: "YOLO | None" = None

_clip_processor: CLIPProcessor | None = None
_clip_model: CLIPModel | None = None

_seg_model = None
_seg_weights = None

_diffusion_pipeline: "StableDiffusionPipeline | None" = None


VOC21_CLASSES: list[str] = [
    "background",
    "aeroplane",
    "bicycle",
    "bird",
    "boat",
    "bottle",
    "bus",
    "car",
    "cat",
    "chair",
    "cow",
    "diningtable",
    "dog",
    "horse",
    "motorbike",
    "person",
    "potted plant",
    "sheep",
    "sofa",
    "train",
    "tv/monitor",
]


VOC21_COLORS: list[tuple[int, int, int]] = [
    (0, 0, 0),
    (128, 0, 0),
    (0, 128, 0),
    (128, 128, 0),
    (0, 0, 128),
    (128, 0, 128),
    (0, 128, 128),
    (128, 128, 128),
    (64, 0, 0),
    (192, 0, 0),
    (64, 128, 0),
    (192, 128, 0),
    (64, 0, 128),
    (192, 0, 128),
    (64, 128, 128),
    (192, 128, 128),
    (0, 64, 0),
    (128, 64, 0),
    (0, 192, 0),
    (128, 192, 0),
    (0, 64, 128),
]


def _get_segmentation():
    """Lazy-load a semantic segmentation model (BO4).

    Uses torchvision DeepLabV3 ResNet101 pretrained on VOC.
    """

    global _seg_model, _seg_weights, _device

    if _device is None:
        _device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    if _seg_model is None or _seg_weights is None:
        try:
            from torchvision.models.segmentation import (
                DeepLabV3_ResNet101_Weights,
                deeplabv3_resnet101,
            )
        except Exception as exc:  # noqa: BLE001
            raise HTTPException(
                status_code=503,
                detail=(
                    "Segmentation model is not available. Install torchvision in the backend environment, "
                    "then restart the backend."
                ),
            ) from exc

        _seg_weights = DeepLabV3_ResNet101_Weights.DEFAULT
        _seg_model = deeplabv3_resnet101(weights=_seg_weights)
        _seg_model.to(_device)
        _seg_model.eval()

    return _seg_model, _seg_weights, _device


def _mask_png_base64_from_class_map(class_map) -> str:
    """Create a palettized PNG mask from a (H,W) uint8 class map."""

    mask = Image.fromarray(class_map.astype("uint8"), mode="P")

    # PIL expects a flat palette list of length 768 (256*3). Fill with zeros.
    palette: list[int] = []
    for r, g, b in VOC21_COLORS:
        palette.extend([r, g, b])
    palette.extend([0, 0, 0] * (256 - len(VOC21_COLORS)))
    mask.putpalette(palette)

    buf = io.BytesIO()
    mask.save(buf, format="PNG")
    return base64.b64encode(buf.getvalue()).decode("ascii")


LANDMARK_LABELS: list[str] = [
    # 🇫🇷 France
    "Eiffel Tower",
    "Louvre Museum",
    "Notre Dame Cathedral",
    "Mont Saint Michel",
    # 🇮🇹 Italy
    "Colosseum",
    "Leaning Tower of Pisa",
    "Roman Forum",
    "Venice Canal",
    # 🇬🇧 UK
    "Big Ben",
    "Tower Bridge",
    "Buckingham Palace",
    "Stonehenge",
    # 🇪🇸 Spain
    "Sagrada Familia",
    "Alhambra",
    "Park Guell",
    # 🇩🇪 Germany
    "Brandenburg Gate",
    "Neuschwanstein Castle",
    # 🇬🇷 Greece
    "Acropolis of Athens",
    "Parthenon",
    # 🇹🇷 Turkey
    "Hagia Sophia",
    "Blue Mosque",
    # 🇪🇬 Egypt
    "Pyramids of Giza",
    "Sphinx",
    # 🇮🇳 India
    "Taj Mahal",
    "Qutub Minar",
    "Gateway of India",
    # 🇨🇳 China
    "Great Wall of China",
    "Forbidden City",
    # 🇯🇵 Japan
    "Mount Fuji",
    "Tokyo Tower",
    "Fushimi Inari Shrine",
    # 🇺🇸 USA
    "Statue of Liberty",
    "Golden Gate Bridge",
    "Empire State Building",
    "Mount Rushmore",
    "Grand Canyon",
    # 🇧🇷 Brazil
    "Christ the Redeemer",
    # 🇦🇺 Australia
    "Sydney Opera House",
    "Sydney Harbour Bridge",
    # 🇦🇪 UAE
    "Burj Khalifa",
    # 🇲🇦 Morocco
    "Hassan II Mosque",
    # 🇷🇺 Russia
    "Saint Basil Cathedral",
    "Kremlin",
    # 🇲🇽 Mexico
    "Chichen Itza",
    # 🇵🇪 Peru
    "Machu Picchu",
    # 🇰🇭 Cambodia
    "Angkor Wat",
    # 🇿🇦 South Africa
    "Table Mountain",
    # 🇸🇬 Singapore
    "Marina Bay Sands",
    # 🇳🇱 Netherlands
    "Amsterdam Canal",
    "Rijksmuseum",
    # 🇨🇦 Canada
    "CN Tower",
    # 🇰🇷 South Korea
    "Gyeongbokgung Palace",
    # 🇹🇭 Thailand
    "Grand Palace Bangkok",
    # 🇻🇦 Vatican
    "St Peter Basilica",
]


def _get_clip_model_id() -> str:
    """Returns the Hugging Face model id for CLIP.

    Uses env var EYE_GOTYOU_CLIP_MODEL if set, otherwise defaults to a common CLIP model.
    """

    override = os.getenv("EYE_GOTYOU_CLIP_MODEL", "").strip()
    return override or "openai/clip-vit-base-patch32"


def _get_clip() -> tuple[CLIPProcessor, CLIPModel, torch.device]:
    """Lazy-load CLIP for BO3 landmark recognition."""

    global _clip_processor, _clip_model, _device

    if _device is None:
        _device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    if _clip_processor is None or _clip_model is None:
        model_id = _get_clip_model_id()
        _clip_processor = CLIPProcessor.from_pretrained(model_id)
        _clip_model = CLIPModel.from_pretrained(model_id)
        _clip_model.to(_device)
        _clip_model.eval()

    return _clip_processor, _clip_model, _device


def _get_yolo_weights_path() -> str:
    """Returns a path/name to YOLO weights.

    - If EYE_GOTYOU_YOLO_WEIGHTS is set, use it.
    - Else, prefer a local file under ./model/yolov8n.pt.
    - Else, fall back to 'yolov8n.pt' (Ultralytics will fetch if allowed).
    """

    override = os.getenv("EYE_GOTYOU_YOLO_WEIGHTS", "").strip()
    if override:
        return override

    local_default = MODEL_DIR / "yolov8n.pt"
    if local_default.exists():
        return str(local_default)

    return "yolov8n.pt"


def _get_yolo() -> "YOLO":
    global _yolo

    if YOLO is None:
        raise HTTPException(
            status_code=503,
            detail=(
                "YOLO is not available. Install the optional dependency: ultralytics. "
                "Then restart the backend."
            ),
        )

    if _yolo is None:
        weights = _get_yolo_weights_path()
        _yolo = YOLO(weights)

    return _yolo


def _get_diffusion_pipeline() -> "StableDiffusionPipeline":
    """Lazy-load Stable Diffusion pipeline for BO5 image generation."""

    global _diffusion_pipeline, _device

    if _device is None:
        _device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    if StableDiffusionPipeline is None:
        raise HTTPException(
            status_code=503,
            detail=(
                "Stable Diffusion is not available. Install diffusers in the backend environment, "
                "then restart the backend."
            ),
        )

    if _diffusion_pipeline is None:
        model_id = "runwayml/stable-diffusion-v1-5"
        try:
            dtype = torch.float16 if _device.type == "cuda" else torch.float32
            _diffusion_pipeline = StableDiffusionPipeline.from_pretrained(
                model_id,
                torch_dtype=dtype,
            )
            _diffusion_pipeline = _diffusion_pipeline.to(_device)
        except Exception as exc:  # noqa: BLE001
            raise HTTPException(
                status_code=503,
                detail=f"Failed to load Stable Diffusion pipeline: {str(exc)}",
            ) from exc

    return _diffusion_pipeline


@app.on_event("startup")
def _startup_load_model() -> None:
    """Load BLIP processor + model once at server startup."""
    global _processor, _model, _device

    if not MODEL_DIR.exists():
        raise RuntimeError(f"Local model folder not found: {MODEL_DIR}")

    # Keep it simple: use GPU if available, otherwise CPU.
    _device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    try:
        _processor = BlipProcessor.from_pretrained(
            str(MODEL_DIR), local_files_only=True
        )
        _model = BlipForConditionalGeneration.from_pretrained(
            str(MODEL_DIR), local_files_only=True
        )
    except Exception as exc:  # noqa: BLE001 - show a clear startup error
        raise RuntimeError(
            "Failed to load local BLIP model from ./model. "
            "Check that config/tokenizer/processor files are present."
        ) from exc

    _model.to(_device)
    _model.eval()


@app.post("/detect")
async def detect_obstacles(image: UploadFile = File(...)) -> dict:
    """Detect objects/obstacles in an image using YOLO (Ultralytics).

    Returns detections in image pixel coordinates.
    """

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image file")

    try:
        raw = await image.read()
        pil_image = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image")

    model = _get_yolo()

    # Ultralytics accepts PIL images directly.
    results = model.predict(pil_image, verbose=False)
    if not results:
        return {"image": {"width": pil_image.size[0], "height": pil_image.size[1]}, "detections": []}

    result0 = results[0]
    names = getattr(result0, "names", {})
    boxes = getattr(result0, "boxes", None)
    if boxes is None:
        return {"image": {"width": pil_image.size[0], "height": pil_image.size[1]}, "detections": []}

    detections: list[dict] = []

    xyxy = boxes.xyxy.tolist() if getattr(boxes, "xyxy", None) is not None else []
    confs = boxes.conf.tolist() if getattr(boxes, "conf", None) is not None else []
    clss = boxes.cls.tolist() if getattr(boxes, "cls", None) is not None else []

    for i in range(min(len(xyxy), len(confs), len(clss))):
        x1, y1, x2, y2 = xyxy[i]
        cls_id = int(clss[i])
        label = names.get(cls_id, str(cls_id)) if isinstance(names, dict) else str(cls_id)
        detections.append(
            {
                "label": label,
                "confidence": float(confs[i]),
                "bbox": {
                    "x1": float(x1),
                    "y1": float(y1),
                    "x2": float(x2),
                    "y2": float(y2),
                },
            }
        )

    return {
        "image": {"width": pil_image.size[0], "height": pil_image.size[1]},
        "detections": detections,
    }


@app.post("/caption")
async def caption_image(image: UploadFile = File(...)) -> dict[str, str]:
    """Generate an image caption using the local BLIP model."""
    if _processor is None or _model is None or _device is None:
        raise HTTPException(status_code=503, detail="Model not loaded yet")

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image file")

    try:
        raw = await image.read()
        pil_image = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image")

    # Preprocess
    inputs = _processor(images=pil_image, return_tensors="pt")
    inputs = {k: v.to(_device) for k, v in inputs.items()}

    # Generate caption
    with torch.inference_mode():
        output_ids = _model.generate(**inputs, max_new_tokens=30)

    caption = _processor.decode(output_ids[0], skip_special_tokens=True).strip()
    return {"caption": caption}


@app.post("/landmark")
async def recognize_landmark(image: UploadFile = File(...), top_k: int = 5) -> dict:
    """Recognize landmarks/monuments using CLIP + a fixed label list (BO3).

    The model ranks the predefined LANDMARK_LABELS against the uploaded image.
    """

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image file")

    if top_k < 1:
        top_k = 1
    if top_k > 20:
        top_k = 20

    try:
        raw = await image.read()
        pil_image = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image")

    processor, model, device = _get_clip()

    inputs = processor(
        text=LANDMARK_LABELS,
        images=pil_image,
        return_tensors="pt",
        padding=True,
    )
    inputs = {k: v.to(device) for k, v in inputs.items()}

    with torch.inference_mode():
        outputs = model(**inputs)
        probs = outputs.logits_per_image.softmax(dim=1)[0]

    k = min(top_k, probs.shape[0])
    top_probs, top_indices = torch.topk(probs, k)

    results: list[dict] = []
    for p, idx in zip(top_probs.tolist(), top_indices.tolist()):
        results.append({"label": LANDMARK_LABELS[int(idx)], "probability": float(p)})

    best = results[0] if results else None

    return {
        "predicted": best,
        "top_k": results,
        "labels_count": len(LANDMARK_LABELS),
    }


@app.post("/segment")
async def segment_scene(image: UploadFile = File(...)) -> dict:
    """Semantic segmentation of a scene (BO4).

    Returns a palettized PNG mask (base64) and the list of classes present.
    """

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload an image file")

    try:
        raw = await image.read()
        pil_image = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image")

    model, weights, device = _get_segmentation()
    preprocess = weights.transforms()

    input_tensor = preprocess(pil_image).unsqueeze(0).to(device)

    with torch.inference_mode():
        out = model(input_tensor)["out"]  # (1, C, H', W')
        out = F.interpolate(
            out,
            size=(pil_image.height, pil_image.width),
            mode="bilinear",
            align_corners=False,
        )
        class_map_t = out.argmax(1)[0].to("cpu", dtype=torch.uint8)

    class_ids = torch.unique(class_map_t).tolist()
    class_ids_sorted = sorted(int(x) for x in class_ids)

    classes_present: list[dict] = []
    for cid in class_ids_sorted:
        if 0 <= cid < len(VOC21_CLASSES):
            classes_present.append({"id": cid, "label": VOC21_CLASSES[cid]})
        else:
            classes_present.append({"id": cid, "label": str(cid)})

    mask_b64 = _mask_png_base64_from_class_map(class_map_t.numpy())

    return {
        "image": {"width": pil_image.width, "height": pil_image.height},
        "mask_png_base64": mask_b64,
        "classes_present": classes_present,
    }


@app.post("/generate")
async def generate_landmark_image(prompt: str = "") -> dict:
    """Generate a tourist landmark image using Stable Diffusion (BO5).

    Takes a text prompt describing a landmark and returns a generated image as base64.
    """

    if not prompt or not prompt.strip():
        raise HTTPException(
            status_code=400,
            detail="Please provide a landmark name or description in the prompt parameter",
        )

    prompt = prompt.strip()

    # Build a rich prompt for high-quality landmark generation
    full_prompt = f"""
    Ultra realistic photo of {prompt},
    famous tourist landmark,
    detailed architecture,
    natural lighting,
    4k, professional photography
    """

    negative_prompt = "blurry, low quality, distorted, unrealistic"

    try:
        pipeline = _get_diffusion_pipeline()

        with torch.inference_mode():
            image = pipeline(
                prompt=full_prompt,
                negative_prompt=negative_prompt,
                num_inference_steps=25,
                guidance_scale=7.5,
            ).images[0]

        # Convert PIL image to base64
        buf = io.BytesIO()
        image.save(buf, format="PNG")
        image_b64 = base64.b64encode(buf.getvalue()).decode("ascii")

        return {
            "prompt": prompt,
            "image_png_base64": image_b64,
            "width": image.width,
            "height": image.height,
        }
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate image: {str(exc)}",
        ) from exc

