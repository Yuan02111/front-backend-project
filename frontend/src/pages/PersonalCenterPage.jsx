// src/pages/PersonalCenterPage.jsx 联调版
import React, { useContext, useState, useEffect } from 'react'; // 重新引入useEffect
import { AppContext } from '../contexts/AppContext';
import { getViolationRecords } from '../services/api'; // 引入后端违规记录接口
import Navbar from '../components/Navbar';

const PersonalCenterPage = () => {
  const { currentUser, reservations } = useContext(AppContext);
  // 将模拟的违规记录改为状态（从后端接口获取）
  const [violationRecords, setViolationRecords] = useState([]); 
  const [loading, setLoading] = useState(false); // 新增：加载状态
  const [errorMsg, setErrorMsg] = useState(''); // 新增：错误提示

  // 从后端获取真实违规记录
  useEffect(() => {
    const fetchViolations = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        // 调用后端接口（传递当前用户ID）
        const res = await getViolationRecords(currentUser.id);
        setViolationRecords(res.data || []); // 存储后端返回的真实数据
      } catch (error) {
        console.error('获取违规记录失败：', error);
        setErrorMsg('获取违规记录失败，请稍后重试');
        setViolationRecords([]);
      } finally {
        setLoading(false);
      }
    };

    // 仅当用户ID存在时请求
    if (currentUser.id) {
      fetchViolations();
    }
  }, [currentUser.id]); // 依赖用户ID，用户变化时重新请求


  // 直接计算统计数据（保留原逻辑）
  const userReservations = reservations.filter(res => res.userId === currentUser.id);
  const userStats = {
    total: userReservations.length,
    pending: userReservations.filter(res => res.status === 'pending').length,
    completed: userReservations.filter(res => res.status === 'completed').length,
    canceled: userReservations.filter(res => res.status === 'canceled').length,
    late: violationRecords.filter(record => record.type === 'late').length,
    noShow: violationRecords.filter(record => record.type === 'noShow').length
  };


  // 获取违规类型文本（保留原逻辑）
  const getViolationTypeText = (type) => {
    return type === 'late' ? '迟到' : '爽约';
  };


  return (
    <>
      <Navbar />
      <div className="page-container">
        <h3 className="mb-4">个人中心</h3>


        {/* 个人信息卡片（保留原逻辑） */}
        <div className="card-container mb-4">
          <h5 className="mb-3">个人信息</h5>
          <div className="mb-2">
            <span className="fw-bold">姓名：</span>
            {currentUser.name}
          </div>
          <div className="mb-2">
            <span className="fw-bold">学号：</span>
            {currentUser.studentId}
          </div>
          <div className="mb-2">
            <span className="fw-bold">账户ID：</span>
            {currentUser.id}
          </div>
        </div>


        {/* 预约统计卡片（保留原逻辑） */}
        <div className="card-container mb-4">
          <h5 className="mb-3">预约统计</h5>
          <div className="d-flex flex-wrap gap-3">
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">总预约数</h6>
                <p className="fs-3 fw-bold">{userStats.total}</p>
              </div>
            </div>
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">待使用</h6>
                <p className="fs-3 fw-bold text-warning">{userStats.pending}</p>
              </div>
            </div>
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">已完成</h6>
                <p className="fs-3 fw-bold text-success">{userStats.completed}</p>
              </div>
            </div>
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">已取消</h6>
                <p className="fs-3 fw-bold text-danger">{userStats.canceled}</p>
              </div>
            </div>
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">迟到记录</h6>
                <p className="fs-3 fw-bold text-warning">{userStats.late}</p>
              </div>
            </div>
            <div className="card bg-light p-3" style={{ width: '180px' }}>
              <div className="text-center">
                <h6 className="text-muted">爽约记录</h6>
                <p className="fs-3 fw-bold text-danger">{userStats.noShow}</p>
              </div>
            </div>
          </div>
        </div>


        {/* 违规记录（新增加载/错误状态） */}
        <div className="card-container">
          <h5 className="mb-3">违规记录</h5>

          {/* 加载中 */}
          {loading && (
            <div className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">加载中...</span>
              </div>
            </div>
          )}

          {/* 错误提示 */}
          {errorMsg && !loading && (
            <div className="alert alert-danger" role="alert">
              {errorMsg}
            </div>
          )}

          {/* 无数据 */}
          {!loading && !errorMsg && violationRecords.length === 0 && (
            <div className="text-center text-muted">
              暂无违规记录，保持良好履约习惯！
            </div>
          )}

          {/* 有数据（保留原表格逻辑） */}
          {!loading && !errorMsg && violationRecords.length > 0 && (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>序号</th>
                    <th>自习室</th>
                    <th>座位号</th>
                    <th>日期</th>
                    <th>时段</th>
                    <th>违规类型</th>
                    <th>描述</th>
                  </tr>
                </thead>
                <tbody>
                  {violationRecords.map((record, index) => (
                    <tr key={record.id}>
                      <td>{index + 1}</td>
                      <td>{record.roomName}</td>
                      <td>{record.seatNum}</td>
                      <td>{record.date}</td>
                      <td>{record.timeSlot}</td>
                      <td>
                        <span className={record.type === 'late' ? 'text-warning' : 'text-danger'}>
                          {getViolationTypeText(record.type)}
                        </span>
                      </td>
                      <td>{record.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PersonalCenterPage;