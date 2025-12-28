// src/utils/dateUtils.js
/**
 * 格式化日期为 YYYY-MM-DD
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期字符串
 */
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 格式化时间戳为 YYYY-MM-DD HH:mm:ss
 * @param {number} timestamp - 时间戳
 * @returns {string} 格式化后的日期时间字符串
 */
export const formatTimestamp = (timestamp) => {
  if (!timestamp) return '';
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

/**
 * 判断两个日期是否为同一天
 * @param {string} date1 - 日期字符串1（YYYY-MM-DD）
 * @param {string} date2 - 日期字符串2（YYYY-MM-DD）
 * @returns {boolean} 是否为同一天
 */
export const isSameDay = (date1, date2) => {
  if (!date1 || !date2) return false;
  return date1 === date2;
};