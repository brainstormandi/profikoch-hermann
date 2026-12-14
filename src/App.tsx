import '@fontsource/source-sans-3/300.css';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/500.css';
import '@fontsource/source-sans-3/600.css';
import '@fontsource/source-sans-3/700.css';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScrollManager } from './components/ScrollManager';
import { MobileCallBar } from './components/MobileCallBar';
import { LandingPage } from './pages/LandingPage';
import { KochGesuchtPage } from './pages/KochGesuchtPage';
import { RegionPage } from './pages/RegionPage';
import { Impressum } from './pages/Impressum';
import { Datenschutz } from './pages/Datenschutz';
import { NotFoundPage } from './pages/NotFoundPage';
import './index.css';

export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/koch-gesucht" element={<KochGesuchtPage />} />
        <Route path="/mietkoch-salzburg" element={<RegionPage regionSlug="salzburg" />} />
        <Route path="/mietkoch-tirol" element={<RegionPage regionSlug="tirol" />} />
        <Route path="/mietkoch-vorarlberg" element={<RegionPage regionSlug="vorarlberg" />} />
        <Route path="/mietkoch-kaernten" element={<RegionPage regionSlug="kaernten" />} />
        <Route path="/mietkoch-steiermark" element={<RegionPage regionSlug="steiermark" />} />
        <Route path="/mietkoch-wien" element={<RegionPage regionSlug="wien" />} />
        <Route path="/mietkoch-oberoesterreich" element={<RegionPage regionSlug="oberoesterreich" />} />
        <Route path="/mietkoch-niederoesterreich" element={<RegionPage regionSlug="niederoesterreich" />} />
        <Route path="/mietkoch-burgenland" element={<RegionPage regionSlug="burgenland" />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <MobileCallBar />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
