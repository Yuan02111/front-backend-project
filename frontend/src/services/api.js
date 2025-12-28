// src/services/api.js - 联调版（替换所有模拟逻辑）
// 1. 配置后端基础地址（替换为真实地址）
const baseUrl = 'http://localhost:8080/api'; // 后端实际地址

// 2. 封装通用请求函数（处理跨域、请求头、响应解析）
const request = async (url, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      // 若后端需要token，添加认证头（如登录后存储的token）
      // 'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    credentials: 'include', // 若后端需要cookie跨域，添加此项
    ...options
  };

  try {
    const response = await fetch(`${baseUrl}${url}`, defaultOptions);
    const data = await response.json();
    
    // 统一响应拦截：若后端code非200，抛出错误
    if (data.code !== 200) {
      throw new Error(data.msg || '接口请求失败');
    }
    return data;
  } catch (error) {
    console.error(`请求${url}失败：`, error);
    throw error; // 抛给上层处理提示
  }
};

// 3. 改写所有接口为真实请求
// GET - 查询所有预约记录
export const getReservations = async () => {
  return request('/reservations', { method: 'GET' });
};

// POST - 新增预约记录
export const addReservation = async (reservation) => {
  return request('/reservations', {
    method: 'POST',
    body: JSON.stringify(reservation) // 传真实预约参数
  });
};

// PUT - 修改预约状态（如取消/完成）
export const updateReservationStatus = async (id, status) => {
  return request(`/reservations/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status })
  });
};

// DELETE - 删除预约记录
export const deleteReservation = async (id) => {
  return request(`/reservations/${id}`, { method: 'DELETE' });
};

// 新增：若后端有“个人违规记录”接口，补充调用逻辑
export const getViolationRecords = async (userId) => {
  return request(`/users/${userId}/violations`, { method: 'GET' });
};