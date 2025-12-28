// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import SeatViewPage from './pages/SeatViewPage';
import ReservationListPage from './pages/ReservationListPage';
import ReservationConfirmPage from './pages/ReservationConfirmPage';
import PersonalCenterPage from './pages/PersonalCenterPage';

function App() {
  return (
    // 全局状态提供者包裹路由
    <AppProvider>
      <Router>
        <Routes>
          {/* 首页/座位视图页（默认路由） */}
          <Route path="/" element={<SeatViewPage />} />
          {/* 我的预约列表页 */}
          <Route path="/reservations" element={<ReservationListPage />} />
          {/* 预约确认页 */}
          <Route path="/reservation-confirm" element={<ReservationConfirmPage />} />
          {/* 个人中心/违规记录页 */}
          <Route path="/personal" element={<PersonalCenterPage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;