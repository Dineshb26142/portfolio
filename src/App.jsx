import { MotionConfig } from 'framer-motion';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';

/**
 * Root application wrapped with HashRouter for seamless GitHub Pages routing
 * and MotionConfig respecting the user's reduced-motion OS preference.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </MotionConfig>
  );
}
