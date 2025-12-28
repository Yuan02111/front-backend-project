package com.campus.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.entity.Seat;
import org.apache.ibatis.annotations.Mapper;

/**
 * 座位Mapper接口
 * 对应实体：Seat
 * 功能：基础CRUD操作（MyBatis-Plus BaseMapper已封装）
 */
@Mapper
public interface SeatMapper extends BaseMapper<Seat> {
}