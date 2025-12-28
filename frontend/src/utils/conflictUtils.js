// src/utils/conflictUtils.js
/**
 * 前端时段冲突校验
 * @param {Array} reservations - 所有预约记录
 * @param {number} userId - 当前用户ID
 * @param {number} roomId - 当前自习室ID
 * @param {number} seatNum - 当前座位号
 * @param {string} reserveDate - 预约日期（YYYY-MM-DD）
 * @param {number} timeSlotId - 预约时段ID
 * @param {number} excludeId - 排除的预约ID（编辑时排除自身）
 * @returns {boolean} 是否冲突（true=冲突，false=无冲突）
 */
export const checkReservationConflict = (
  reservations,
  userId,
  roomId,
  seatNum,
  reserveDate,
  timeSlotId,
  excludeId = null
) => {
  // 筛选条件：同一自习室 + 同一座位 + 同一日期 + 同一时段 + 有效状态（待使用/已完成）
  const conflictReservation = reservations.find(res => {
    // 排除自身（编辑场景）
    if (res.id === excludeId) return false;
    return res.roomId === roomId &&
      res.seatNum === seatNum &&
      res.reserveDate === reserveDate &&
      res.timeSlotId === timeSlotId &&
      (res.status === 'pending' || res.status === 'completed');
  });

  // 同时校验：当前用户是否在同一时段预约了其他座位（一人一时段只能预约一个座位）
  const userTimeConflict = reservations.find(res => {
    if (res.id === excludeId) return false;
    return res.userId === userId &&
      res.reserveDate === reserveDate &&
      res.timeSlotId === timeSlotId &&
      (res.status === 'pending' || res.status === 'completed');
  });

  // 存在座位冲突或用户时段冲突，均返回true（冲突）
  return !!conflictReservation || !!userTimeConflict;
};