import { createBrowserRouter } from 'react-router';
import { Home } from './screens/Home';
import { Scan } from './screens/Scan';
import { DetectObstacles } from './screens/DetectObstacles';
import { LandmarkRecognition } from './screens/LandmarkRecognition';
import { SceneSegmentation } from './screens/SceneSegmentation';
import { TouristImageGeneration } from './screens/TouristImageGeneration';
import { AudioDescription } from './screens/AudioDescription';
import { Navigation } from './screens/Navigation';
import { TouristInfo } from './screens/TouristInfo';
import { Settings } from './screens/Settings';
import { Explore } from './screens/Explore';
import { Onboarding } from './screens/Onboarding';
import { About } from './screens/About';
import { Help } from './screens/Help';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/onboarding',
    Component: Onboarding,
  },
  {
    path: '/about',
    Component: About,
  },
  {
    path: '/help',
    Component: Help,
  },
  {
    path: '/scan',
    Component: Scan,
  },
  {
    path: '/detect',
    Component: DetectObstacles,
  },
  {
    path: '/landmark',
    Component: LandmarkRecognition,
  },
  {
    path: '/segment',
    Component: SceneSegmentation,
  },
  {
    path: '/generate',
    Component: TouristImageGeneration,
  },
  {
    path: '/audio-guide',
    Component: AudioDescription,
  },
  {
    path: '/navigation',
    Component: Navigation,
  },
  {
    path: '/tourist-info',
    Component: TouristInfo,
  },
  {
    path: '/settings',
    Component: Settings,
  },
  {
    path: '/explore',
    Component: Explore,
  },
]);