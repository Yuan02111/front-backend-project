// src/components/SeatGrid.jsx
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const SeatGrid = () => {
  const { seats, selectedSeat, setSelectedSeat } = useContext(AppContext);

  // 点击座位选择/取消
  const handleSeatClick = (seat) => {
    // 不可用/已预约的座位无法选择
    if (seat.status === 'reserved' || seat.status === 'unavailable') {
      return;
    }

    // 切换选中状态（已选中则取消，未选中则选中）
    if (selectedSeat && selectedSeat.id === seat.id) {
      setSelectedSeat(null);
    } else {
      setSelectedSeat(seat);
    }
  };

  // 获取座位样式类名
  const getSeatClassName = (seat) => {
    let className = 'seat-item ';
    // 优先判断是否为选中状态
    if (selectedSeat && selectedSeat.id === seat.id) {
      className += 'seat-selected';
    } else {
      // 按座位状态添加样式
      switch (seat.status) {
        case 'free':
          className += 'seat-free';
          break;
        case 'reserved':
          className += 'seat-reserved';
          break;
        case 'unavailable':
          className += 'seat-unavailable';
          break;
        default:
          className += 'seat-free';
      }
    }
    return className;
  };

  return (
    <div className="seat-grid-container">
      <h4 className="text-center mb-3">座位布局（点击选择座位）</h4>
      <div className="seat-grid">
        {seats.map((row, rowIndex) => (
          row.map((seat, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={getSeatClassName(seat)}
              onClick={() => handleSeatClick(seat)}
              title={
                seat.status === 'reserved' ? '已预约' :
                seat.status === 'unavailable' ? '不可用' :
                selectedSeat?.id === seat.id ? '已选中' : '空闲'
              }
            >
              {seat.seatNum}
            </div>
          ))
        ))}
      </div>
      {/* 座位状态说明 */}
      <div className="d-flex justify-content-center gap-4 mt-3">
        <div className="d-flex align-items-center">
          <div className="seat-item seat-free me-2" style={{ width: 20, height: 20 }}></div>
          <span>空闲</span>
        </div>
        <div className="d-flex align-items-center">
          <div className="seat-item seat-reserved me-2" style={{ width: 20, height: 20 }}></div>
          <span>已预约</span>
        </div>
        <div className="d-flex align-items-center">
          <div className="seat-item seat-unavailable me-2" style={{ width: 20, height: 20 }}></div>
          <span>不可用</span>
        </div>
        <div className="d-flex align-items-center">
          <div className="seat-item seat-selected me-2" style={{ width: 20, height: 20 }}></div>
          <span>已选中</span>
        </div>
      </div>
    </div>
  );
};

export default SeatGrid;