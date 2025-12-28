// src/components/TimeSelector.jsx
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const TimeSelector = () => {
  const { timeSlots, currentTimeSlot, setCurrentTimeSlot } = useContext(AppContext);

  // 切换时段
  const handleTimeSlotChange = (e) => {
    const timeSlotId = Number(e.target.value);
    const selectedTimeSlot = timeSlots.find(slot => slot.id === timeSlotId);
    if (selectedTimeSlot) {
      setCurrentTimeSlot(selectedTimeSlot);
    }
  };

  return (
    <div className="form-group">
      <label htmlFor="timeSlotSelect" className="form-label fw-bold me-2">时段：</label>
      <select
        id="timeSlotSelect"
        className="form-select w-auto"
        value={currentTimeSlot.id}
        onChange={handleTimeSlotChange}
      >
        {timeSlots.map(slot => (
          <option key={slot.id} value={slot.id}>
            {slot.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TimeSelector;