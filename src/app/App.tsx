import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './AppLayout';
import { IslandPage } from '../pages/IslandPage';
import { RecordPage } from '../pages/RecordPage';
import { ReviewPage } from '../pages/ReviewPage';
import { BreathePage } from '../pages/BreathePage';

// HashRouter：GitHub Pages 沒有後端可以把每個路徑導回 index.html
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<IslandPage />} />
          <Route path="record" element={<RecordPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="breathe" element={<BreathePage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
