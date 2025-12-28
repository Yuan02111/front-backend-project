package com.campus.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.entity.Room;
import org.apache.ibatis.annotations.Mapper;

/**
 * 自习室Mapper接口
 * 对应实体：Room
 * 功能：基础CRUD操作（MyBatis-Plus BaseMapper已封装）
 */
@Mapper
public interface RoomMapper extends BaseMapper<Room> {
}