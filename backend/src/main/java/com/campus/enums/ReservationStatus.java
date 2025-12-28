// src/main/java/com/campus/enums/ReservationStatus.java
package com.campus.enums;

public enum ReservationStatus {
    PENDING("pending", "待使用"),
    COMPLETED("completed", "已完成"),
    CANCELED("canceled", "已取消");

    private String code;
    private String desc;

    ReservationStatus(String code, String desc) {
        this.code = code;
        this.desc = desc;
    }

    public String getCode() {
        return code;
    }

    public String getDesc() {
        return desc;
    }
}