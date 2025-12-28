package com.campus.controller;

import org.springframework.beans.factory.annotation.Autowired;
import com.campus.entity.Reservation;
import com.campus.service.ReservationService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "http://localhost:5173")
public class ReservationController {

    // 1. 声明私有final变量
    private final ReservationService reservationService;

    // 2. 构造器注入（替代@Autowired字段注入）
    @Autowired
    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    // 以下接口逻辑不变，仅替换Map.of()为HashMap即可
    @GetMapping
    public Map<String, Object> getReservations() {
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("data", reservationService.getAllReservations());
        result.put("msg", "查询成功");
        return result;
    }

    @PostMapping
    public Map<String, Object> addReservation(@RequestBody Reservation reservation) {
        Map<String, Object> result = new HashMap<>();
        try {
            Reservation saved = reservationService.addReservation(reservation);
            result.put("code", 200);
            result.put("data", saved);
            result.put("msg", "预约成功");
        } catch (Exception e) {
            result.put("code", 500);
            result.put("msg", "预约失败：" + e.getMessage());
        }
        return result;
    }

    @PutMapping("/{id}")
    public Map<String, Object> updateReservationStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        Map<String, Object> result = new HashMap<>();
        boolean success = reservationService.updateReservationStatus(id, status);
        if (success) {
            result.put("code", 200);
            // 替换Map.of()为HashMap
            Map<String, Object> dataMap = new HashMap<>();
            dataMap.put("id", id);
            dataMap.put("status", status);
            result.put("data", dataMap);
            result.put("msg", "修改成功");
        } else {
            result.put("code", 500);
            result.put("msg", "修改失败");
        }
        return result;
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteReservation(@PathVariable Long id) {
        Map<String, Object> result = new HashMap<>();
        boolean success = reservationService.deleteReservation(id);
        if (success) {
            result.put("code", 200);
            // 替换Map.of()为HashMap
            Map<String, Object> deleteDataMap = new HashMap<>();
            deleteDataMap.put("id", id);
            result.put("data", deleteDataMap);
            result.put("msg", "删除成功");
        } else {
            result.put("code", 500);
            result.put("msg", "删除失败");
        }
        return result;
    }
}