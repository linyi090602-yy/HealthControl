package com.example.web.service.impl;

import java.lang.reflect.InvocationTargetException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.web.dto.AppUserDto;
import com.example.web.dto.HealthIndicatorDto;
import com.example.web.dto.HealthIndicatorRecordDto;
import com.example.web.dto.HealthIndicatorRecordGroupDto;
import com.example.web.dto.HealthIndicatorRecordGroupItemDto;
import com.example.web.dto.HealthIndicatorTypeDto;
import com.example.web.dto.TodayHealthIndicatorRecordDto;
import com.example.web.dto.query.HealthIndicatorRecordPagedInput;
import com.example.web.entity.AppUser;
import com.example.web.entity.HealthIndicator;
import com.example.web.entity.HealthIndicatorRecord;
import com.example.web.entity.HealthIndicatorType;
import com.example.web.mapper.AppUserMapper;
import com.example.web.mapper.HealthIndicatorMapper;
import com.example.web.mapper.HealthIndicatorRecordMapper;
import com.example.web.mapper.HealthIndicatorTypeMapper;
import com.example.web.service.HealthIndicatorRecordService;
import com.example.web.tools.BaseContext;
import com.example.web.tools.Extension;
import com.example.web.tools.dto.IdInput;
import com.example.web.tools.dto.IdsInput;
import com.example.web.tools.dto.PagedResult;

import lombok.SneakyThrows;

/**
 * 健康指标记录功能实现类
 */
@Service
public class HealthIndicatorRecordServiceImpl extends ServiceImpl<HealthIndicatorRecordMapper, HealthIndicatorRecord>
        implements HealthIndicatorRecordService {

    /**
     * 操作数据库AppUser表mapper对象
     */
    @Autowired
    private AppUserMapper AppUserMapper;
    /**
     * 操作数据库的HealthIndicatorRecord表mapper对象
     */
    @Autowired
    private HealthIndicatorRecordMapper HealthIndicatorRecordMapper;
    @Autowired
    private HealthIndicatorMapper HealthIndicatorMapper;
    @Autowired
    private HealthIndicatorTypeMapper HealthIndicatorTypeMapper;

    /**
     * 构建表查询sql
     */
    private LambdaQueryWrapper<HealthIndicatorRecord> BuilderQuery(HealthIndicatorRecordPagedInput input) {
        // 声明一个支持健康指标记录查询的(拉姆达)表达式
        LambdaQueryWrapper<HealthIndicatorRecord> queryWrapper = Wrappers.<HealthIndicatorRecord>lambdaQuery()
                .eq(input.getId() != null && input.getId() != 0, HealthIndicatorRecord::getId, input.getId());
        // 如果前端搜索传入查询条件则拼接查询条件
        if (Extension.isNotNullOrEmpty(input.getIsAbnormity())) {
            queryWrapper = queryWrapper.like(HealthIndicatorRecord::getIsAbnormity, input.getIsAbnormity());
        }

        if (input.getHealthIndicatorTypeId() != null) {
            queryWrapper = queryWrapper.eq(HealthIndicatorRecord::getHealthIndicatorTypeId,
                    input.getHealthIndicatorTypeId());
        }

        if (input.getHealthIndicatorId() != null) {
            queryWrapper = queryWrapper.eq(HealthIndicatorRecord::getHealthIndicatorId, input.getHealthIndicatorId());
        }

        if (input.getRecordUserId() != null) {
            queryWrapper = queryWrapper.eq(HealthIndicatorRecord::getRecordUserId, input.getRecordUserId());
        }
        if (input.getRecordTimeRange() != null && !input.getRecordTimeRange().isEmpty()) {
            queryWrapper = queryWrapper.le(HealthIndicatorRecord::getRecordTime, input.getRecordTimeRange().get(1));
            queryWrapper = queryWrapper.ge(HealthIndicatorRecord::getRecordTime, input.getRecordTimeRange().get(0));
        }

        if (Extension.isNotNullOrEmpty(input.getKeyWord())) {
            queryWrapper = queryWrapper.and(i -> i
                    .like(HealthIndicatorRecord::getIsAbnormity, input.getKeyWord()).or());

        }

        return queryWrapper;
    }

    /**
     * 处理健康指标记录对于的外键数据
     */
    private List<HealthIndicatorRecordDto> DispatchItem(List<HealthIndicatorRecordDto> items)
            throws InvocationTargetException, IllegalAccessException {

        for (HealthIndicatorRecordDto item : items) {

            // 查询出关联的HealthIndicator表信息
            HealthIndicator HealthIndicatorEntity = HealthIndicatorMapper.selectById(item.getHealthIndicatorId());
            item.setHealthIndicatorDto(
                    HealthIndicatorEntity != null ? HealthIndicatorEntity.MapToDto() : new HealthIndicatorDto());

            // 查询出关联的AppUser表信息
            AppUser RecordUserEntity = AppUserMapper.selectById(item.getRecordUserId());
            item.setRecordUserDto(RecordUserEntity != null ? RecordUserEntity.MapToDto() : new AppUserDto());

            // 查询出关联的HealthIndicatorType表信息
            HealthIndicatorType HealthIndicatorTypeEntity = HealthIndicatorTypeMapper
                    .selectById(item.getHealthIndicatorTypeId());
            item.setHealthIndicatorTypeDto(HealthIndicatorTypeEntity != null ? HealthIndicatorTypeEntity.MapToDto()
                    : new HealthIndicatorTypeDto());
        }

        return items;
    }

    /**
     * 健康指标记录分页查询
     */
    @SneakyThrows
    @Override
    public PagedResult<HealthIndicatorRecordDto> List(HealthIndicatorRecordPagedInput input) {
        // 构建where条件+排序
        LambdaQueryWrapper<HealthIndicatorRecord> queryWrapper = BuilderQuery(input);
        // 动态排序处理
        if (input.getSortItem() != null) {
            // 根据字段名动态排序
            queryWrapper.last("ORDER BY " + input.getSortItem().getFieldName()
                    + (input.getSortItem().getIsAsc() ? " ASC" : " DESC"));
        } else {
            // 默认按创建时间从大到小排序
            queryWrapper = queryWrapper.orderByDesc(HealthIndicatorRecord::getCreationTime);
        }

        // 构建一个分页查询的model
        Page<HealthIndicatorRecord> page = new Page<>(input.getPage(), input.getLimit());
        // 从数据库进行分页查询获取健康指标记录数据
        IPage<HealthIndicatorRecord> pageRecords = HealthIndicatorRecordMapper.selectPage(page, queryWrapper);
        // 获取所有满足条件的数据行数
        Long totalCount = HealthIndicatorRecordMapper.selectCount(queryWrapper);
        // 把HealthIndicatorRecord实体转换成HealthIndicatorRecord传输模型
        List<HealthIndicatorRecordDto> items = Extension.copyBeanList(pageRecords.getRecords(),
                HealthIndicatorRecordDto.class);

        DispatchItem(items);
        // 返回一个分页结构给前端
        return PagedResult.GetInstance(items, totalCount);

    }

    /**
     * 单个健康指标记录查询
     */
    @SneakyThrows
    @Override
    public HealthIndicatorRecordDto Get(HealthIndicatorRecordPagedInput input) {
        if (input.getId() == null) {
            return new HealthIndicatorRecordDto();
        }

        PagedResult<HealthIndicatorRecordDto> pagedResult = List(input);
        return pagedResult.getItems().stream().findFirst().orElse(new HealthIndicatorRecordDto());
    }

    /**
     * 健康指标记录创建或者修改
     */
    @SneakyThrows
    @Override
    public HealthIndicatorRecordDto CreateOrEdit(HealthIndicatorRecordDto input) {
        // 声明一个健康指标记录实体
        HealthIndicatorRecord HealthIndicatorRecord = input.MapToEntity();
        // 调用数据库的增加或者修改方法
        saveOrUpdate(HealthIndicatorRecord);
        // 把传输模型返回给前端
        return HealthIndicatorRecord.MapToDto();
    }

    /**
     * 健康指标记录删除
     */
    @Override
    public void Delete(IdInput input) {
        HealthIndicatorRecord entity = HealthIndicatorRecordMapper.selectById(input.getId());
        HealthIndicatorRecordMapper.deleteById(entity);
    }

    /**
     * 健康指标记录批量删除
     */
    @Override
    public void BatchDelete(IdsInput input) {
        for (Integer id : input.getIds()) {
            IdInput idInput = new IdInput();
            idInput.setId(id);
            Delete(idInput);
        }
    }

    /**
     * 健康指标记录批量创建
     */
    @SneakyThrows
    @Override
    public void BatchAdd(List<HealthIndicatorRecordDto> input) {

        for (HealthIndicatorRecordDto item : input) {
            CreateOrEdit(item);
        }
    }

    /**
     * 今日指标记录
     */

    @Override
    @SneakyThrows
    public List<TodayHealthIndicatorRecordDto> TodayRecordList(HealthIndicatorRecordPagedInput input) {
        LocalDateTime beginTime = LocalDate.now().atTime(0, 0, 0);
        LocalDateTime endTime = LocalDate.now().atTime(23, 59, 59);
        // 查询当前的用户
        AppUser user = AppUserMapper.selectById(input.getRecordUserId());
        // 查询今日所有记录，按时间降序排序
        List<HealthIndicatorRecord> allRecords = HealthIndicatorRecordMapper
                .selectList(Wrappers.<HealthIndicatorRecord>lambdaQuery()
                        .eq(HealthIndicatorRecord::getRecordUserId, input.getRecordUserId())
                        .ge(HealthIndicatorRecord::getRecordTime, beginTime)
                        .le(HealthIndicatorRecord::getRecordTime, endTime)
                        .orderByDesc(HealthIndicatorRecord::getRecordTime));

        // 在Java中进行分组，每个指标只保留最新的一条记录
        Map<Integer, HealthIndicatorRecord> latestRecordMap = new HashMap<>();
        for (HealthIndicatorRecord record : allRecords) {
            if (!latestRecordMap.containsKey(record.getHealthIndicatorId())) {
                latestRecordMap.put(record.getHealthIndicatorId(), record);
            }
        }

        List<TodayHealthIndicatorRecordDto> todayHealthIndicatorRecordDtoList = new ArrayList<>();
        // 遍历每个指标的最新记录
        for (HealthIndicatorRecord item : latestRecordMap.values()) {
            TodayHealthIndicatorRecordDto todayHealthIndicatorRecordDto = new TodayHealthIndicatorRecordDto();
            todayHealthIndicatorRecordDto.setHealthIndicatorTypeId(item.getHealthIndicatorTypeId());
            todayHealthIndicatorRecordDto.setRecordUserId(item.getRecordUserId());
            todayHealthIndicatorRecordDto.setRecordTime(item.getRecordTime());
            todayHealthIndicatorRecordDto.setRecordValue(item.getRecordValue());
            todayHealthIndicatorRecordDto.setIsAbnormity(item.getIsAbnormity());
            todayHealthIndicatorRecordDto.setLastRecordValue(item.getRecordValue());
            // 查询出关联的HealthIndicator表信息
            HealthIndicator HealthIndicatorEntity = HealthIndicatorMapper.selectById(item.getHealthIndicatorId());
            todayHealthIndicatorRecordDto.setHealthIndicatorDto(
                    HealthIndicatorEntity != null ? HealthIndicatorEntity.MapToDto() : new HealthIndicatorDto());

            // 查询出关联的HealthIndicatorType表信息
            HealthIndicatorType HealthIndicatorTypeEntity = HealthIndicatorTypeMapper
                    .selectById(item.getHealthIndicatorTypeId());
            todayHealthIndicatorRecordDto
                    .setHealthIndicatorTypeDto(HealthIndicatorTypeEntity != null ? HealthIndicatorTypeEntity.MapToDto()
                            : new HealthIndicatorTypeDto());

            // 得到当前指标上一个记录
            HealthIndicatorRecord lastRecord = HealthIndicatorRecordMapper
                    .selectOne(Wrappers.<HealthIndicatorRecord>lambdaQuery()
                            .ne(HealthIndicatorRecord::getId, item.getId())
                            .eq(HealthIndicatorRecord::getHealthIndicatorId, item.getHealthIndicatorId())
                            .eq(HealthIndicatorRecord::getRecordUserId, input.getRecordUserId())
                            .orderByDesc(HealthIndicatorRecord::getRecordTime).last("LIMIT 1"));
            todayHealthIndicatorRecordDto.setLastRecordValue(lastRecord != null ? lastRecord.getRecordValue() : 0);

            todayHealthIndicatorRecordDtoList.add(todayHealthIndicatorRecordDto);

        }
        return todayHealthIndicatorRecordDtoList;
    }

    /**
     * 根据传入的分类id 和时间范围查询对应的指标数据
     */
    @Override
    @SneakyThrows
    public List<HealthIndicatorRecordGroupDto> RecordListStatistics(HealthIndicatorRecordPagedInput input) {
        input.setRecordUserId(BaseContext.getCurrentUserDto().getUserId());
        LambdaQueryWrapper<HealthIndicatorRecord> queryWrapper = BuilderQuery(input);
        queryWrapper.orderByDesc(HealthIndicatorRecord::getRecordTime);

        List<HealthIndicatorRecord> record = HealthIndicatorRecordMapper.selectList(queryWrapper);
        var items = Extension.copyBeanList(record, HealthIndicatorRecordDto.class);

        // 处理外键关联信息
        DispatchItem(items);

        // 先根据日期进行分组，然后取每个指标在该日期的最新记录
        Map<LocalDate, Map<Integer, HealthIndicatorRecordDto>> dateGroupMap = new HashMap<>();

        for (HealthIndicatorRecordDto item : items) {
            LocalDate recordDate = item.getRecordTime().toLocalDate();
            Integer indicatorId = item.getHealthIndicatorId();

            // 如果该日期的分组不存在，创建新的分组
            dateGroupMap.computeIfAbsent(recordDate, k -> new HashMap<>());

            // 如果该日期该指标还没有记录，或者当前记录时间更晚，则更新记录
            Map<Integer, HealthIndicatorRecordDto> indicatorMap = dateGroupMap.get(recordDate);
            if (!indicatorMap.containsKey(indicatorId) ||
                    item.getRecordTime().isAfter(indicatorMap.get(indicatorId).getRecordTime())) {
                indicatorMap.put(indicatorId, item);
            }
        }

        // 构建返回结果
        List<HealthIndicatorRecordGroupDto> groupList = new ArrayList<>();
        for (Map.Entry<LocalDate, Map<Integer, HealthIndicatorRecordDto>> dateEntry : dateGroupMap.entrySet()) {
            HealthIndicatorRecordGroupDto groupDto = new HealthIndicatorRecordGroupDto();
            groupDto.setDate(dateEntry.getKey());

            // 将该日期下的所有指标记录转换为列表
            List<HealthIndicatorRecordGroupItemDto> dayItems = new ArrayList<>();
            for (Map.Entry<Integer, HealthIndicatorRecordDto> entry : dateEntry.getValue().entrySet()) {
                HealthIndicatorRecordDto item = entry.getValue();
                HealthIndicatorRecordGroupItemDto itemDto = new HealthIndicatorRecordGroupItemDto();
                itemDto.setHealthIndicatorName(item.getHealthIndicatorDto().getName());
                itemDto.setRecordValue(item.getRecordValue());
                dayItems.add(itemDto);
            }
            groupDto.setItems(dayItems);

            groupList.add(groupDto);
        }

        // 按日期降序排序
        groupList.sort((a, b) -> b.getDate().compareTo(a.getDate()));

        return groupList;
    }

}
