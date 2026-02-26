<template>
    <div class="card-list-box" v-if="columnList.length > 0">
        <el-card class="box-card">
            <!-- 功能区域插槽 -->
            <slot name="header"></slot>

            <!-- 卡片列表主体 -->
            <div class="card-list-body" v-loading="listLoading" element-loading-text="加载数据中~~~">
                <div v-if="datalist.length === 0" class="empty-state">
                    <el-empty description="暂无数据"></el-empty>
                </div>
                <div v-else class="card-list-container">
                    <div 
                        v-for="(row, index) in datalist" 
                        :key="index" 
                        class="card-item"
                        :class="{ 'card-selected': isSelected(row) }"
                        @click="handleCardClick(row)"
                    >
                        <div class="card-checkbox" v-if="enableSelection" @click.stop="toggleSelection(row)">
                            <el-checkbox :model-value="isSelected(row)" @change="toggleSelection(row)" />
                        </div>
                        <div class="card-content">
                            <!-- 卡片头部区域 -->
                            <div class="card-header">
                                <div class="card-title-area">
                                    <!-- 标题字段（通常是第一个非隐藏字段） -->
                                    <div class="card-title" v-if="getTitleField(row)">
                                        {{ getTitleField(row) }}
                                    </div>
                                    <div class="card-subtitle" v-if="getSubtitleField(row)">
                                        {{ getSubtitleField(row) }}
                                    </div>
                                </div>
                                <div class="card-avatar" v-if="props.avatarField && getAvatarField(row)">
                                    <el-image 
                                        :src="getAvatarField(row)" 
                                        fit="cover"
                                        class="avatar-image"
                                    >
                                        <template #error>
                                            <div class="avatar-error">
                                                <img :src="defaultAvatar" alt="默认头像" class="default-avatar-img" />
                                            </div>
                                        </template>
                                    </el-image>
                                </div>
                            </div>

                            <!-- 卡片内容区域 -->
                            <div class="card-body">
                                <div 
                                    v-for="(col, colIdx) in displayColumns" 
                                    :key="colIdx"
                                    class="card-field"
                                >
                                    <div class="field-label">{{ col.title }}</div>
                                    <div class="field-value">
                                        <slot :name="col.key" :row="row">
                                            <span v-if="col.type === '1' || col.type === '8' || !col.type">{{ formatFieldValue(row, col) }}</span>
                                            <span v-else-if="col.type === '2' || col.type === '3'">{{ YMDFormat(GetObjectValue(row, col.key)) }}</span>
                                            <el-tag v-else-if="col.type === '9'" v-for="(tag, tagIdx) in (GetObjectValue(row, col.key) || [])" :key="tagIdx" type="primary" class="field-tag">{{ tag }}</el-tag>
                                            <el-tag v-else-if="col.type === '21'" :type="GetObjectValue(row, col.key) ? 'success' : 'info'">{{ GetObjectValue(row, col.key) ? '是' : '否' }}</el-tag>
                                            <div v-else-if="col.type === '12'" class="images-container">
                                                <el-image 
                                                    v-for="(img, imgIdx) in (Array.isArray(GetObjectValue(row, col.key)) ? GetObjectValue(row, col.key) : (GetObjectValue(row, col.key) ? GetObjectValue(row, col.key).split(',') : []))" 
                                                    :key="imgIdx"
                                                    :src="img" 
                                                    style="width: 60px; height: 60px; border-radius: 4px; margin-right: 8px; margin-bottom: 8px;"
                                                    fit="cover"
                                                >
                                                    <template #error>
                                                        <div class="image-error">
                                                            <el-icon><Picture /></el-icon>
                                                        </div>
                                                    </template>
                                                </el-image>
                                            </div>
                                            <el-image 
                                                v-else-if="col.type === '17'" 
                                                :src="GetObjectValue(row, col.key)" 
                                                style="width: 60px; height: 60px; border-radius: 4px;"
                                                fit="cover"
                                            >
                                                <template #error>
                                                    <div class="image-error">
                                                        <el-icon><Picture /></el-icon>
                                                    </div>
                                                </template>
                                            </el-image>
                                            <div v-else-if="col.type === '18' || col.type === '23'" class="richtext-content">
                                                {{ formatFieldValue(row, col) }}
                                            </div>
                                            <span v-else>{{ formatFieldValue(row, col) }}</span>
                                        </slot>
                                    </div>
                                </div>
                            </div>

                            <!-- 卡片操作区域 -->
                            <div class="card-footer" v-if="hasOperateSlot">
                                <slot name="Operate" :row="row"></slot>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 分页组件 -->
                <div class="custom-pagination">
                    <el-pagination 
                        v-model:current-page="pagination.page" 
                        v-model:page-size="pagination.limit"
                        :page-sizes="pagination.pageSizes" 
                        :total="pagination.total" 
                        background
                        layout="total, sizes, prev, pager, next, jumper" 
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange" 
                    />
                </div>
            </div>
        </el-card>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/默认头像.png';
import { Post } from '@/api/http';
import { useCommonStore } from '@/store';
import { ElMessage } from 'element-plus';
import { User, Picture } from '@element-plus/icons-vue';
import { computed, onMounted, ref, useSlots } from 'vue';

const commonStore = useCommonStore();
const slots = useSlots();

const YMDFormat = window.YMDFormat;

// 定义props
const props = defineProps({
    url: {
        type: String,
        default: ''
    },
    column: {
        type: Array,
        default: () => []
    },
    where: {
        type: Object,
        default: () => ({})
    },
    // 标题字段key
    titleField: {
        type: String,
        default: ''
    },
    // 副标题字段key
    subtitleField: {
        type: String,
        default: ''
    },
    // 头像字段key
    avatarField: {
        type: String,
        default: 'ImageUrls'
    },
    // 是否启用选择功能（用于批量删除）
    enableSelection: {
        type: Boolean,
        default: false
    }
});

// 定义emit
const emit = defineEmits(['fetchDataSuccess', 'rowClick', 'rowSelectionChange']);

// 响应式数据
const datalist = ref([]);
const listLoading = ref(true);
const where_ = ref({});
const searchWhere = ref({});
const selectedRows = ref([]);

// 分页配置
const pagination = ref({
    limit: 12,
    page: 1,
    total: 0,
    pageSizes: [12, 24, 48, 96]
});

// 计算属性：过滤隐藏列
const columnList = computed(() => {
    return props.column.filter(x => !x.hidden);
});

// 计算属性：显示在卡片中的列（排除操作列和隐藏列）
const displayColumns = computed(() => {
    return columnList.value.filter(col => {
        // 排除操作列
        if (col.type === '4' || col.key === 'Operate') return false;
        // 排除标题、副标题字段（这些在头部显示）
        if (col.key === props.titleField || col.key === props.subtitleField) return false;
        // 排除头像字段（如果设置了 avatarField，该字段只在头部显示，不在内容中显示）
        if (props.avatarField && col.key === props.avatarField) return false;
        return true;
    });
});

// 检查是否有操作插槽
const hasOperateSlot = computed(() => {
    return !!slots.Operate;
});

// 获取标题字段值
const getTitleField = (row) => {
    if (props.titleField) {
        // 优先从处理后的数据中获取（嵌套字段已经被提取到 dataItem 中）
        if (row[props.titleField]) {
            return row[props.titleField];
        }
        // 如果没有，从原始数据中获取
        if (row.OrginValue) {
            return GetObjectValue(row.OrginValue, props.titleField) || '';
        }
        // 最后尝试直接从 row 中获取
        return GetObjectValue(row, props.titleField) || '';
    }
    // 如果没有指定，使用第一个非隐藏字段
    const firstCol = columnList.value.find(col => col.type !== 4 && col.key !== 'Operate');
    if (firstCol) {
        if (row[firstCol.key]) {
            return row[firstCol.key];
        }
        if (row.OrginValue) {
            return GetObjectValue(row.OrginValue, firstCol.key) || '';
        }
        return GetObjectValue(row, firstCol.key) || '';
    }
    return '';
};

// 获取副标题字段值
const getSubtitleField = (row) => {
    if (props.subtitleField) {
        // 优先从处理后的数据中获取（嵌套字段已经被提取到 dataItem 中）
        if (row[props.subtitleField]) {
            return row[props.subtitleField];
        }
        // 如果没有，从原始数据中获取
        if (row.OrginValue) {
            return GetObjectValue(row.OrginValue, props.subtitleField) || '';
        }
        // 最后尝试直接从 row 中获取
        return GetObjectValue(row, props.subtitleField) || '';
    }
    return '';
};

// 获取头像字段值
const getAvatarField = (row) => {
    if (props.avatarField) {
        // 优先从处理后的数据中获取（嵌套字段已经被提取到 dataItem 中）
        let avatar = row[props.avatarField];
        if (!avatar && row.OrginValue) {
            avatar = GetObjectValue(row.OrginValue, props.avatarField);
        }
        if (!avatar) {
            avatar = GetObjectValue(row, props.avatarField);
        }
        if (!avatar) return '';
        if (Array.isArray(avatar)) {
            return avatar[0] || '';
        }
        if (typeof avatar === 'string' && avatar.includes(',')) {
            return avatar.split(',')[0];
        }
        return avatar;
    }
    return '';
};

// 去除HTML标签
const stripHtml = (html) => {
    if (!html) return '';
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
};

// 截断文本
const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

// 格式化字段值
const formatFieldValue = (row, col) => {
    // 优先从处理后的数据中获取（嵌套字段已经被提取到 dataItem 中）
    let value = row[col.key];
    // 如果没有，从原始数据中获取
    if ((value === null || value === undefined) && row.OrginValue) {
        value = GetObjectValue(row.OrginValue, col.key);
    }
    // 最后尝试直接从 row 中获取（使用 GetObjectValue 处理嵌套字段）
    if (value === null || value === undefined) {
        value = GetObjectValue(row, col.key);
    }
    if (value === null || value === undefined) return '-';
    // 如果是数组（如图片数组），返回第一个
    if (Array.isArray(value)) {
        return value.length > 0 ? value[0] : '-';
    }
    // 如果是富文本类型，去除HTML标签并截断
    if (col.type === '18' || col.type === '23') {
        const plainText = stripHtml(value);
        return truncateText(plainText, 100);
    }
    return value;
};

// 分页事件
const handleCurrentChange = (val) => {
    pagination.value.page = val;
    fetchDataList(searchWhere.value);
};

// 分页大小事件
const handleSizeChange = (val) => {
    pagination.value.limit = val;
    pagination.value.page = 1;
    fetchDataList(searchWhere.value);
};

// 卡片点击事件
const handleCardClick = (row) => {
    emit('rowClick', { selectRow: row });
};

// 判断卡片是否被选中
const isSelected = (row) => {
    return selectedRows.value.some(item => item.Id === row.Id || item.OrginValue?.Id === row.OrginValue?.Id);
};

// 切换选择状态
const toggleSelection = (row) => {
    const index = selectedRows.value.findIndex(item => item.Id === row.Id || item.OrginValue?.Id === row.OrginValue?.Id);
    if (index > -1) {
        selectedRows.value.splice(index, 1);
    } else {
        selectedRows.value.push(row);
    }
    emit('rowSelectionChange', { selectRow: selectedRows.value });
};

// 获取对象中指定key的值
const GetObjectValue = (obj, name) => {
    if (!name || !obj) return undefined;
    if (name.indexOf('.') !== -1) {
        const array = name.split('.');
        let value = obj;
        for (const item of array) {
            if (value == null) return undefined;
            value = value[item];
        }
        return value;
    }
    return obj[name];
};

// 获取数据列表
const fetchDataList = async (searchWhere = {}) => {
    listLoading.value = true;
    try {
        const { Data: { Items, TotalCount } } = await Post(props.url, {
            Limit: pagination.value.limit,
            Page: pagination.value.page,
            ...where_.value,
            ...searchWhere
        });

        const dataList = Items.map((item, index) => {
            const dataItem = {};
            props.column.forEach((element) => {
                if (element.template) {
                    dataItem[element.key] = element.template(item, index);
                } else {
                    dataItem[element.key] = GetObjectValue(item, element.key);
                }

                if (element.type == 12) { // IMAGES类型
                    if (element.template) {
                        dataItem[element.key] = dataItem[element.key]?.split(',');
                    } else {
                        dataItem[element.key] = GetObjectValue(item, element.key)?.split(',');
                    }
                }
            });
            dataItem.OrginValue = item;
            return dataItem;
        });

        datalist.value = dataList;
        selectedRows.value = []; // 清空选择
        pagination.value.total = parseInt(TotalCount);
        emit('fetchDataSuccess', { items: Items, totalCount: TotalCount });
    } catch (error) {
        ElMessage.error('获取数据失败');
    } finally {
        listLoading.value = false;
    }
};

// 初始化
onMounted(() => {
    where_.value = props.where;
    fetchDataList();
});

// 暴露方法给父组件
defineExpose({
    Reload: (where) => {
        pagination.value.page = 1;
        pagination.value.total = 0;
        const newSearchWhere = where ? { ...where } : {};
        searchWhere.value = newSearchWhere;
        fetchDataList(newSearchWhere);
    },
    GetSelectionRow: () => selectedRows.value
});
</script>

<style scoped lang="scss">
/* 卡片列表容器 - Arco Design Pro 风格 */
.card-list-box {
    margin-top: 20px;
    
    .box-card {
        border: 1px solid var(--health-border-light, #F2F3F5);
        border-radius: var(--health-radius-md, 8px);
        box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
        
        :deep(.el-card__body) {
            padding: 20px;
        }
    }
}

/* 卡片列表主体 */
.card-list-body {
    padding-top: 20px;
}

/* 空状态 */
.empty-state {
    padding: 60px 0;
}

/* 卡片列表容器 */
.card-list-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
    margin-bottom: 20px;
}

/* 单个卡片项 */
.card-item {
    background: var(--health-bg-card, #FFFFFF);
    border: 1px solid var(--health-border-light, #F2F3F5);
    border-radius: var(--health-radius-md, 8px);
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    overflow: hidden;
    position: relative;

    &:hover {
        box-shadow: var(--health-shadow-base, 0 2px 8px rgba(0, 0, 0, 0.08));
        border-color: var(--health-border, #E5E6EB);
        transform: translateY(-2px);
    }
    
    &.card-selected {
        border-color: var(--health-primary, #165DFF);
        box-shadow: var(--health-shadow-base, 0 2px 8px rgba(0, 0, 0, 0.08));
    }
}

/* 卡片选择框 */
.card-checkbox {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 10;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 4px;
    padding: 4px;
}

/* 卡片内容 */
.card-content {
    padding: 20px;
}

/* 卡片头部 */
.card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--health-border-light, #F2F3F5);
}

.card-title-area {
    flex: 1;
    min-width: 0;
}

.card-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--health-text-primary, #1D2129);
    margin-bottom: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.card-subtitle {
    font-size: 14px;
    color: var(--health-text-secondary, #86909C);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.card-avatar {
    flex-shrink: 0;
    margin-left: 12px;
}

.avatar-image {
    width: 56px;
    height: 56px;
    border-radius: var(--health-radius-base, 6px);
    overflow: hidden;
}

.avatar-error {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--health-bg-light, #F7F8FA);
    color: var(--health-text-tertiary, #C9CDD4);
    
    .default-avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}

/* 卡片主体 */
.card-body {
    margin-bottom: 16px;
}

.card-field {
    display: flex;
    margin-bottom: 12px;
    
    &:last-child {
        margin-bottom: 0;
    }
}

.field-label {
    font-size: 13px;
    color: var(--health-text-secondary, #86909C);
    min-width: 80px;
    flex-shrink: 0;
}

.field-value {
    flex: 1;
    font-size: 14px;
    color: var(--health-text-primary, #1D2129);
    word-break: break-word;
    
    .field-tag {
        margin-right: 8px;
        margin-bottom: 4px;
    }
}

.image-error {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--health-bg-light, #F7F8FA);
    color: var(--health-text-tertiary, #C9CDD4);
}

/* 图片容器 */
.images-container {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

/* 富文本内容 */
.richtext-content {
    color: var(--health-text-primary, #1D2129);
    line-height: 1.6;
    word-break: break-word;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
}

/* 卡片底部操作区 */
.card-footer {
    padding-top: 16px;
    border-top: 1px solid var(--health-border-light, #F2F3F5);
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

/* 分页样式 */
.custom-pagination {
    margin-top: 20px;
    display: flex;
    flex-direction: row-reverse;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .card-list-container {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 16px;
    }
    
    .card-content {
        padding: 16px;
    }
}

@media (max-width: 480px) {
    .card-list-container {
        grid-template-columns: 1fr;
    }
}
</style>

