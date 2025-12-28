// src/main/java/com/campus/enums/SeatStatus.java
package com.campus.enums;

public enum SeatStatus {
    FREE("free", "空闲"),
    RESERVED("reserved", "已预约"),
    UNAVAILABLE("unavailable", "不可用");

    private String code;
    private String desc;

    SeatStatus(String code, String desc) {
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