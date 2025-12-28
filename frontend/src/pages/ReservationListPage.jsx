// src/pages/ReservationListPage.jsx 关键修复点
import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { updateReservationStatus, deleteReservation } from '../services/api';
import { formatTimestamp } from '../utils/dateUtils';
import Navbar from '../components/Navbar';

const ReservationListPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // 修复：解构loading和setLoading
  const { currentUser, reservations, setReservations, loading, setLoading } = useContext(AppContext);
  const [userReservations, setUserReservations] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // 初始化：筛选当前用户的预约，并处理成功提示
  useEffect(() => {
    // 筛选当前用户的预约
    const filtered = reservations.filter(res => res.userId === currentUser.id);
    setUserReservations(filtered);

    // 处理路由跳转带来的成功提示
    if (location.state?.successMsg) {
      setSuccessMsg(location.state.successMsg);
      // 3秒后隐藏提示
      setTimeout(() => {
        setSuccessMsg('');
      }, 3000);
    }
  }, [reservations, currentUser.id, location.state]);

  // 状态筛选
  useEffect(() => {
    let filtered = reservations.filter(res => res.userId === currentUser.id);
    if (statusFilter !== 'all') {
      filtered = filtered.filter(res => res.status === statusFilter);
    }
    setUserReservations(filtered);
  }, [statusFilter, reservations, currentUser.id]);

  // 取消预约（修改状态为canceled）
  const handleCancelReservation = async (id) => {
    if (!window.confirm('确定要取消该预约吗？')) {
      return;
    }

    setLoading(true);
    try {
      const res = await updateReservationStatus(id, 'canceled');
      if (res.code === 200) {
        // 更新全局预约列表
        const updatedReservations = reservations.map(item => {
          if (item.id === id) {
            return { ...item, status: 'canceled' };
          }
          return item;
        });
        setReservations(updatedReservations);
        setSuccessMsg('取消预约成功！');
        setTimeout(() => {
          setSuccessMsg('');
        }, 3000);
      } else {
        setErrorMsg(res.msg || '取消预约失败，请重试！');
      }
    } catch (error) {
      console.error('取消预约失败：', error);
      setErrorMsg('网络异常，取消预约失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  // 删除预约
  const handleDeleteReservation = async (id) => {
    if (!window.confirm('确定要删除该预约记录吗？删除后不可恢复！')) {
      return;
    }

    setLoading(true);
    try {
      const res = await deleteReservation(id);
      if (res.code === 200) {
        // 更新全局预约列表
        const updatedReservations = reservations.filter(item => item.id !== id);
        setReservations(updatedReservations);
        setSuccessMsg('删除预约记录成功！');
        setTimeout(() => {
          setSuccessMsg('');
        }, 3000);
      } else {
        setErrorMsg(res.msg || '删除预约失败，请重试！');
      }
    } catch (error) {
      console.error('删除预约失败：', error);
      setErrorMsg('网络异常，删除预约失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  // 获取预约状态文本和样式
  const getReservationStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { text: '待使用', className: 'status-pending' };
      case 'completed':
        return { text: '已完成', className: 'status-completed' };
      case 'canceled':
        return { text: '已取消', className: 'status-canceled' };
      default:
        return { text: '未知', className: '' };
    }
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <h3 className="mb-4">我的预约</h3>

        {/* 提示信息 */}
        {successMsg && (
          <div className="alert alert-success mt-3" role="alert">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="alert alert-danger mt-3" role="alert">
            {errorMsg}
          </div>
        )}

        {/* 筛选栏 */}
        <div className="filter-bar">
          <label htmlFor="statusFilter" className="form-label fw-bold me-2">状态筛选：</label>
          <select
            id="statusFilter"
            className="form-select w-auto"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">全部</option>
            <option value="pending">待使用</option>
            <option value="completed">已完成</option>
            <option value="canceled">已取消</option>
          </select>
        </div>

        {/* 预约列表 */}
        {loading ? (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : userReservations.length === 0 ? (
          <div className="card-container text-center mt-3">
            <h5>暂无预约记录</h5>
            <button
              className="btn-custom btn-primary-custom mt-3"
              onClick={() => navigate('/')}
            >
              去预约
            </button>
          </div>
        ) : (
          <div className="card-container mt-3">
            {userReservations.map(res => {
              const statusInfo = getReservationStatusInfo(res.status);
              return (
                <div key={res.id} className="reservation-item">
                  <div className="reservation-info">
                    <div>
                      <span className="fw-bold">自习室：</span>
                      {res.roomName}
                    </div>
                    <div>
                      <span className="fw-bold">座位号：</span>
                      {res.seatNum}
                    </div>
                    <div>
                      <span className="fw-bold">日期/时段：</span>
                      {res.reserveDate} {res.timeSlotName}
                    </div>
                    <div>
                      <span className="fw-bold">备注：</span>
                      {res.note}
                    </div>
                    <div>
                      <span className="fw-bold">创建时间：</span>
                      {formatTimestamp(res.createTime)}
                    </div>
                  </div>
                  <div className="d-flex flex-column align-items-end gap-2">
                    <span className={`reservation-status ${statusInfo.className}`}>
                      {statusInfo.text}
                    </span>
                    {/* 仅待使用状态可取消 */}
                    {res.status === 'pending' && (
                      <button
                        className="btn-custom btn-danger-custom"
                        onClick={() => handleCancelReservation(res.id)}
                        disabled={loading}
                      >
                        取消预约
                      </button>
                    )}
                    {/* 所有状态均可删除记录 */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteReservation(res.id)}
                      disabled={loading}
                    >
                      删除记录
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default ReservationListPage;