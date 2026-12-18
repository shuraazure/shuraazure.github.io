import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChooserPage } from './pages/ChooserPage';
import { CreativePage } from './pages/CreativePage';
import { MinimalPage } from './pages/MinimalPage';
import { ResumePage } from './pages/ResumePage';
import { ArcadePage } from './pages/ArcadePage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChooserPage />} />
        <Route path="/creative" element={<CreativePage />} />
        <Route path="/minimal" element={<MinimalPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/arcade" element={<ArcadePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
