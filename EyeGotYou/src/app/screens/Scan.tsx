import { useState, useEffect } from 'react';
import { Camera, Volume2, ArrowLeft, Zap, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

interface DetectedObject {
  id: string;
  label: string;
  confidence: number;
  position: { x: number; y: number };
}

export function Scan() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([]);
  const [sceneDescription, setSceneDescription] = useState('');

  useEffect(() => {
    if (isScanning) {
      // Simulate AI detection
      const timeout = setTimeout(() => {
        setDetectedObjects([
          { id: '1', label: 'Monument', confidence: 0.95, position: { x: 45, y: 30 } },
          { id: '2', label: 'Street Sign', confidence: 0.88, position: { x: 70, y: 50 } },
          { id: '3', label: 'Pedestrian Crossing', confidence: 0.92, position: { x: 30, y: 70 } },
        ]);
        setSceneDescription('You are facing a historic monument. There is a street sign to your right and a pedestrian crossing ahead.');
        setIsScanning(false);
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [isScanning]);

  const handleScan = () => {
    setIsScanning(true);
    setDetectedObjects([]);
    setSceneDescription('');
  };

  const handleListenDescription = () => {
    // Simulate audio playback
    const utterance = new SpeechSynthesisUtterance(sceneDescription);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-background">
      <VoiceButton />
      <EmergencyButton />
      
      {/* Header */}
      <div className="bg-[#1a1a24] border-b border-[rgba(255,255,255,0.1)] p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-3 hover:bg-[#2d2d3d] rounded-xl transition-all"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h2 className="text-white flex-1">Scan Environment</h2>
          <Camera size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Camera Preview */}
        <div className="relative bg-[#1a1a24] rounded-3xl overflow-hidden mb-6 aspect-[4/3] border-2 border-[rgba(255,255,255,0.1)]">
          {/* Simulated camera view */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d3d] to-[#1a1a24] flex items-center justify-center">
            {isScanning ? (
              <div className="text-center">
                <Zap size={48} className="text-[#4a90ff] mx-auto mb-4 animate-pulse" />
                <p className="text-white">Analyzing environment...</p>
              </div>
            ) : detectedObjects.length > 0 ? (
              <>
                {detectedObjects.map((obj) => (
                  <div
                    key={obj.id}
                    className="absolute bg-[#4a90ff] bg-opacity-20 border-2 border-[#4a90ff] rounded-lg p-2"
                    style={{
                      left: `${obj.position.x}%`,
                      top: `${obj.position.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <span className="text-white text-sm whitespace-nowrap">
                      {obj.label}
                    </span>
                  </div>
                ))}
              </>
            ) : (
              <div className="text-center">
                <Camera size={48} className="text-[#a0a0b0] mx-auto mb-4" />
                <p className="text-[#a0a0b0]">Point camera at your surroundings</p>
              </div>
            )}
          </div>

          {/* Scan overlay grid */}
          {isScanning && (
            <div className="absolute inset-0 border-2 border-[#4a90ff] animate-pulse">
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="border border-[#4a90ff] opacity-30"></div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Scan Button */}
        <AccessibleButton
          variant="primary"
          size="xl"
          icon={Camera}
          fullWidth
          onClick={handleScan}
          disabled={isScanning}
          className="mb-6"
        >
          {isScanning ? 'Scanning...' : 'Start Scan'}
        </AccessibleButton>

        {/* Scene Description */}
        {sceneDescription && (
          <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={24} className="text-[#4a90ff]" aria-hidden="true" />
              <h3 className="text-white">Scene Description</h3>
            </div>
            <p className="text-[#f5f5f7] mb-6 leading-relaxed">
              {sceneDescription}
            </p>
            <AccessibleButton
              variant="accent"
              size="lg"
              icon={Volume2}
              fullWidth
              onClick={handleListenDescription}
            >
              Listen to Description
            </AccessibleButton>
          </div>
        )}

        {/* Detected Objects List */}
        {detectedObjects.length > 0 && (
          <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
            <h3 className="text-white mb-4">Detected Objects</h3>
            <div className="space-y-3">
              {detectedObjects.map((obj) => (
                <div
                  key={obj.id}
                  className="bg-[#2d2d3d] rounded-xl p-4 flex justify-between items-center"
                >
                  <span className="text-white">{obj.label}</span>
                  <span className="text-[#4a90ff]">
                    {Math.round(obj.confidence * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
