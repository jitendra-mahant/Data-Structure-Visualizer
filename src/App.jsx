import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';

import LandingPage from './pages/LandingPage';
import StackSimulationPage from './pages/StackSimulationPage';
import QueueSimulationPage from './pages/QueueSimulationPage';
import TreeSimulationPage from './pages/TreeSimulationPage';
import HashMapSimulationPage from './pages/HashMapSimulationPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="stack" element={<StackSimulationPage />} />
          <Route path="queue" element={<QueueSimulationPage />} />
          <Route path="tree" element={<TreeSimulationPage />} />
          <Route path="hashmap" element={<HashMapSimulationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
