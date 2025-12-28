// src/pages/ReservationConfirmPage.jsx
import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { addReservation } from '../services/api';
import { checkReservationConflict } from '../utils/conflictUtils';
import Navbar from '../components/Navbar';

const ReservationConfirmPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, reservations, setReservations } = useContext(AppContext);
  const [note, setNote] = useState(''); // 预约备注
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 从路由状态中获取已选信息
  const [reservationInfo, setReservationInfo] = useState({
    seat: null,
    room: null,
    date: '',
    timeSlot: null
  });

  // 初始化预约信息
  useEffect(() => {
    if (location.state) {
      const { seat, room, date, timeSlot } = location.state;
      if (!seat || !room || !date || !timeSlot) {
        navigate('/'); // 无参数则返回首页
        return;
      }
      setReservationInfo({ seat, room, date, timeSlot });
    } else {
      navigate('/'); // 无状态则返回首页
    }
  }, [location.state, navigate]);

  // 前端二次冲突校验
  const validateConflict = () => {
    const { seat, room, date, timeSlot } = reservationInfo;
    const hasConflict = checkReservationConflict(
      reservations,
      currentUser.id,
      room.id,
      seat.seatNum,
      date,
      timeSlot.id
    );
    if (hasConflict) {
      setErrorMsg('该座位在当前时段已被预约，无法重复预约！');
      return false;
    }
    return true;
  };

  // 提交预约
  const handleConfirmReservation = async () => {
    setErrorMsg('');
    // 1. 校验预约信息是否完整
    const { seat, room, date, timeSlot } = reservationInfo;
    if (!seat || !room || !date || !timeSlot) {
      setErrorMsg('预约信息不完整，请返回重新选择！');
      return;
    }

    // 2. 前端冲突校验
    if (!validateConflict()) {
      return;
    }

    // 3. 构造预约数据
    const newReservation = {
      id: Date.now(), // 临时ID，后端会替换
      userId: currentUser.id,
      userName: currentUser.name,
      roomId: room.id,
      roomName: room.name,
      seatNum: seat.seatNum,
      seatId: seat.id,
      reserveDate: date,
      timeSlotId: timeSlot.id,
      timeSlotName: timeSlot.name,
      note: note || '无备注',
      status: 'pending', // 待使用状态
      createTime: Date.now()
    };

    // 4. 调用接口新增预约
    setLoading(true);
    try {
      const res = await addReservation(newReservation);
      if (res.code === 200) {
        // 更新全局预约列表
        setReservations([...reservations, res.data]);
        // 跳转至我的预约页
        navigate('/reservations', {
          state: {
            successMsg: '预约成功！'
          }
        });
      } else {
        setErrorMsg(res.msg || '预约失败，请重试！');
      }
    } catch (error) {
      console.error('新增预约失败：', error);
      setErrorMsg('网络异常，预约失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  // 返回首页
  const handleGoBack = () => {
    navigate('/');
  };

  const { seat, room, date, timeSlot } = reservationInfo;

  return (
    <>
      <Navbar />
      <div className="page-container">
        <h3 className="mb-4">预约确认</h3>

        {/* 预约信息卡片 */}
        <div className="card-container">
          <h5 className="mb-3">预约信息</h5>
          <div className="mb-2">
            <span className="fw-bold">自习室：</span>
            {room?.name || '未知'}
          </div>
          <div className="mb-2">
            <span className="fw-bold">座位号：</span>
            {seat?.seatNum || '未知'}
          </div>
          <div className="mb-2">
            <span className="fw-bold">预约日期：</span>
            {date || '未知'}
          </div>
          <div className="mb-2">
            <span className="fw-bold">预约时段：</span>
            {timeSlot?.name || '未知'}
          </div>
          <div className="mb-3">
            <label htmlFor="noteInput" className="form-label fw-bold">备注：</label>
            <textarea
              id="noteInput"
              className="form-control"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="请输入预约备注（如：学习2小时、考研复习等）"
            ></textarea>
          </div>
        </div>

        {/* 错误提示 */}
        {errorMsg && (
          <div className="alert alert-danger mt-3" role="alert">
            {errorMsg}
          </div>
        )}

        {/* 按钮组 */}
        <div className="d-flex gap-3 mt-4">
          <button
            className="btn-custom btn-danger-custom"
            onClick={handleGoBack}
            disabled={loading}
          >
            返回
          </button>
          <button
            className="btn-custom btn-primary-custom"
            onClick={handleConfirmReservation}
            disabled={loading}
          >
            {loading ? '提交中...' : '确认预约'}
          </button>
        </div>
      </div>
    </>
  );
};

export default ReservationConfirmPage;