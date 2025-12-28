// src/main/java/com/campus/service/ReminderTask.java
package com.campus.service;

import com.campus.entity.Reservation;
import com.campus.entity.TimeSlot;
import com.campus.mapper.TimeSlotMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@Component
public class ReminderTask {

    @Autowired
    private ReservationService reservationService;

    @Autowired
    private TimeSlotMapper timeSlotMapper;

    private SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
    private SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");

    // 每分钟执行一次
    @Scheduled(cron = "0 * * * * ?")
    public void checkAndRemindReservations() {
        List<Reservation> pendingReservations = reservationService.getPendingReservationsForReminder();
        Date now = new Date();

        for (Reservation reservation : pendingReservations) {
            try {
                // 获取时段信息
                TimeSlot timeSlot = timeSlotMapper.selectById(reservation.getTimeSlotId());
                if (timeSlot == null) continue;

                // 构建预约开始时间
                String startTimeStr = reservation.getReserveDate() + " " + timeSlot.getStartTime() + ":00";
                Date startTime = sdf.parse(startTimeStr);

                // 计算提前15分钟的时间点
                long reminderTime = startTime.getTime() - 15 * 60 * 1000;

                // 如果当前时间已过提醒时间，标记为已提醒
                if (now.getTime() >= reminderTime) {
                    // 实际应用中这里可以添加发送提醒的逻辑
                    System.out.println("提醒用户：" + reservation.getUserName() +
                            "，您预约的" + reservation.getReserveDate() +
                            " " + timeSlot.getName() + "的座位即将开始使用");

                    // 更新提醒状态
                    reservation.setReminderStatus(1);
                    reservationService.updateById(reservation);
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
    }
}