// src/components/RoomSelector.jsx
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const RoomSelector = () => {
  const { rooms, currentRoom, setCurrentRoom } = useContext(AppContext);

  // 切换自习室
  const handleRoomChange = (e) => {
    const roomId = Number(e.target.value);
    const selectedRoom = rooms.find(room => room.id === roomId);
    if (selectedRoom) {
      setCurrentRoom(selectedRoom);
    }
  };

  return (
    <div className="form-group">
      <label htmlFor="roomSelect" className="form-label fw-bold me-2">自习室：</label>
      <select
        id="roomSelect"
        className="form-select w-auto"
        value={currentRoom.id}
        onChange={handleRoomChange}
      >
        {rooms.map(room => (
          <option key={room.id} value={room.id}>
            {room.name}（共{room.seatCount}个座位）
          </option>
        ))}
      </select>
    </div>
  );
};

export default RoomSelector;