package com.campus.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.entity.TimeSlot;
import org.apache.ibatis.annotations.Mapper;

/**
 * 时段Mapper接口
 * 对应实体：TimeSlot
 * 功能：基础CRUD操作（MyBatis-Plus BaseMapper已封装）
 */
@Mapper
public interface TimeSlotMapper extends BaseMapper<TimeSlot> {
}