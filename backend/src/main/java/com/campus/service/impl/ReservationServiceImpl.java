// src/main/java/com/campus/service/impl/ReservationServiceImpl.java
package com.campus.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.entity.Reservation;
import com.campus.enums.ReservationStatus;
import com.campus.mapper.ReservationMapper;
import com.campus.service.ReservationService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationServiceImpl extends ServiceImpl<ReservationMapper, Reservation> implements ReservationService {

    @Override
    public List<Reservation> getAllReservations() {
        return baseMapper.selectList(null);
    }

    @Override
    public Reservation addReservation(Reservation reservation) {
        reservation.setStatus(ReservationStatus.PENDING.getCode());
        reservation.setReminderStatus(0); // 初始化为未提醒
        baseMapper.insert(reservation);
        return reservation;
    }

    @Override
    public boolean updateReservationStatus(Long id, String status) {
        Reservation reservation = new Reservation();
        reservation.setId(id);
        reservation.setStatus(status);
        return baseMapper.updateById(reservation) > 0;
    }

    @Override
    public boolean deleteReservation(Long id) {
        return baseMapper.deleteById(id) > 0;
    }

    @Override
    public List<Reservation> getPendingReservationsForReminder() {
        QueryWrapper<Reservation> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("status", ReservationStatus.PENDING.getCode());
        queryWrapper.eq("reminder_status", 0);
        return baseMapper.selectList(queryWrapper);
    }
}