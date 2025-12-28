// src/main/java/com/campus/service/ReservationService.java
package com.campus.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.campus.entity.Reservation;

import java.util.List;

public interface ReservationService extends IService<Reservation> {
    List<Reservation> getAllReservations();
    Reservation addReservation(Reservation reservation);
    boolean updateReservationStatus(Long id, String status);
    boolean deleteReservation(Long id);
    List<Reservation> getPendingReservationsForReminder();
}