// src/pages/SeatViewPage.jsx
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import RoomSelector from '../components/RoomSelector';
import TimeSelector from '../components/TimeSelector';
import SeatGrid from '../components/SeatGrid';
import Navbar from '../components/Navbar';

const SeatViewPage = () => {
  const { currentRoom, currentDate, setCurrentDate, selectedSeat } = useContext(AppContext);
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  // 切换日期
  const handleDateChange = (e) => {
    setCurrentDate(e.target.value);
    setErrorMsg('');
  };

  // 提交预约（跳转到确认页）
  const handleReservationSubmit = () => {
    // 校验：是否选中座位
    if (!selectedSeat) {
      setErrorMsg('请先选择一个空闲座位！');
      return;
    }

    // 校验：日期是否为过去日期
    const today = new Date().toISOString().split('T')[0];
    if (currentDate < today) {
      setErrorMsg('无法预约过去的日期，请选择当前或未来日期！');
      return;
    }

    // 跳转到预约确认页，并携带参数
    navigate('/reservation-confirm', {
      state: {
        seat: selectedSeat,
        room: currentRoom,
        date: currentDate,
        timeSlot: currentTimeSlot // 从全局上下文获取
      }
    });
  };

  // 从全局上下文解构当前时段
  const { currentTimeSlot } = useContext(AppContext);

  return (
    <>
      <Navbar />
      <div className="page-container">
        <h3 className="mb-4">座位预约</h3>

        {/* 筛选栏：自习室 + 日期 + 时段 */}
        <div className="filter-bar">
          <RoomSelector />
          <div className="form-group">
            <label htmlFor="dateSelect" className="form-label fw-bold me-2">日期：</label>
            <input
              type="date"
              id="dateSelect"
              className="form-control w-auto"
              value={currentDate}
              onChange={handleDateChange}
              min={new Date().toISOString().split('T')[0]} // 禁止选择过去日期
            />
          </div>
          <TimeSelector />
        </div>

        {/* 错误提示 */}
        {errorMsg && (
          <div className="alert alert-danger mt-3" role="alert">
            {errorMsg}
          </div>
        )}

        {/* 座位网格 */}
        <SeatGrid />

        {/* 预约按钮 */}
        <div className="d-flex justify-content-center mt-4">
          <button
            className="btn-custom btn-primary-custom"
            onClick={handleReservationSubmit}
          >
            确认选择，进入预约
          </button>
        </div>
      </div>
    </>
  );
};

export default SeatViewPage;