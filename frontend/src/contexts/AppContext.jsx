// src/contexts/AppContext.jsx 完整修复版
import React, { createContext, useState, useEffect, useCallback } from 'react'; // 新增导入useCallback
import { getReservations } from '../services/api';

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 1. 用户状态
  const [currentUser] = useState({
    id: 1,
    name: '张三',
    studentId: '2022000000'
  });

  // 2. 自习室状态
  const rooms = [
    { id: 1, name: '图书馆一楼自习室', seatCount: 60 },
    { id: 2, name: '图书馆二楼自习室', seatCount: 80 },
    { id: 3, name: '教学楼A座301', seatCount: 50 }
  ];
  const [currentRoom, setCurrentRoom] = useState(rooms[0]);

  // 3. 日期和时段状态
  const timeSlots = [
    { id: 1, name: '08:00-10:00' },
    { id: 2, name: '10:00-12:00' },
    { id: 3, name: '14:00-16:00' },
    { id: 4, name: '16:00-18:00' },
    { id: 5, name: '18:30-20:30' },
    { id: 6, name: '20:30-22:30' }
  ];
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentTimeSlot, setCurrentTimeSlot] = useState(timeSlots[0]);

  // 4. 座位/预约状态
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);

  // 核心修复：用useCallback缓存initSeats，仅依赖变化时重建
  const initSeats = useCallback(() => {
    const rowCount = Math.ceil(currentRoom.seatCount / 10);
    const newSeats = Array(rowCount).fill().map((_, rowIndex) => {
      return Array(10).fill().map((_, colIndex) => {
        const seatNum = rowIndex * 10 + colIndex + 1;
        const reserved = reservations.some(res => {
          return res.roomId === currentRoom.id &&
            res.seatNum === seatNum &&
            res.reserveDate === currentDate &&
            res.timeSlotId === currentTimeSlot.id &&
            (res.status === 'pending' || res.status === 'completed');
        });
        const unavailable = (seatNum % 15 === 0);
        return {
          id: `${currentRoom.id}-${seatNum}`,
          seatNum,
          roomId: currentRoom.id,
          status: unavailable ? 'unavailable' : (reserved ? 'reserved' : 'free'),
          rowIndex,
          colIndex
        };
      });
    });
    setSeats(newSeats);
    setSelectedSeat(null);
  }, [currentRoom, currentDate, currentTimeSlot, reservations]); // 明确initSeats的依赖项

  // 初始化预约数据
  useEffect(() => {
    const fetchReservations = async () => {
      setLoading(true);
      try {
        const res = await getReservations();
        setReservations(res.data || []);
      } catch (error) {
        console.error('获取预约记录失败：', error);
        setReservations([]);
      } finally {
        setLoading(false);
        initSeats();
      }
    };
    fetchReservations();
  }, [initSeats]); // 依赖缓存后的initSeats

  // 切换日期/时段重新初始化座位
  useEffect(() => {
    initSeats();
  }, [initSeats]); // 依赖缓存后的initSeats

  const contextValue = {
    currentUser,
    rooms,
    currentRoom,
    setCurrentRoom,
    currentDate,
    setCurrentDate,
    timeSlots,
    currentTimeSlot,
    setCurrentTimeSlot,
    seats,
    selectedSeat,
    setSelectedSeat,
    reservations,
    setReservations,
    loading
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};