package com.campus.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.entity.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户Mapper接口
 * 对应实体：User
 * 功能：基础CRUD操作（MyBatis-Plus BaseMapper已封装）
 */
@Mapper
public interface UserMapper extends BaseMapper<User> {
}