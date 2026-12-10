import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './AppLayout';
import { IslandPage } from '../pages/IslandPage';
import { PlaceholderPage } from '../pages/PlaceholderPage';

// HashRouter：GitHub Pages 沒有後端可以把每個路徑導回 index.html
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<IslandPage />} />
          <Route path="record" element={<PlaceholderPage title="記錄今日心情" />} />
          <Route path="review" element={<PlaceholderPage title="回顧" />} />
          <Route path="breathe" element={<PlaceholderPage title="呼吸角落" />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
