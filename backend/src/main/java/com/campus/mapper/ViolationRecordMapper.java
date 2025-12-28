package com.campus.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.entity.ViolationRecord;
import org.apache.ibatis.annotations.Mapper;

/**
 * 违规记录Mapper接口
 * 对应实体：ViolationRecord
 * 功能：基础CRUD操作（MyBatis-Plus BaseMapper已封装）
 */
@Mapper
public interface ViolationRecordMapper extends BaseMapper<ViolationRecord> {
}