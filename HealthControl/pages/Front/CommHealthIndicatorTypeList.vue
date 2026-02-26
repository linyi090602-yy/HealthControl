<template>
    <view>
        <!-- 导航栏 -->
        <uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar left-icon="left"
            left-text="返回" @clickLeft="goBack" title="官方健康指标" />

        <!-- 页面内容 -->
        <view class="page-content">
            <!-- 页面描述 -->
            <view class="page-description">
                <view class="description-text">
                    选择官方推荐的健康指标分类，科学管理您的健康数据
                </view>
            </view>

            <!-- 搜索栏 -->
            <view class="search-section">
                <view class="search-box">
                    <uni-icons type="search" size="18" color="#999"></uni-icons>
                    <input class="search-input" v-model="searchKeyword" placeholder="搜索指标名称或描述" @input="handleSearch" />
                    <view v-if="searchKeyword" class="search-clear" @click="clearSearch">
                        <uni-icons type="clear" size="16" color="#999"></uni-icons>
                    </view>
                </view>
            </view>

            <!-- 批量操作栏 -->
            <view v-if="isBatchMode" class="batch-toolbar">
                <view class="batch-info">
                    <text class="batch-text">已选择 {{ selectedCount }} 项</text>
                </view>
                <view class="batch-actions">
                    <button class="batch-btn" @click="selectAllInCategory">全选当前分类</button>
                    <button class="batch-btn primary" @click="confirmBatchSelect" v-if="selectedCount > 0">
                        确认添加({{ selectedCount }})
                    </button>
                    <button class="batch-btn cancel" @click="cancelBatchMode">取消</button>
                </view>
            </view>

            <!-- 操作栏 -->
            <view v-else class="action-toolbar">
                <button class="toolbar-btn" @click="toggleBatchMode">
                    <uni-icons type="checkmarkempty" size="16" color="#3b82f6"></uni-icons>
                    <text>批量选择</text>
                </button>
                <button class="toolbar-btn" @click="expandAll">
                    <uni-icons type="arrowdown" size="16" color="#3b82f6"></uni-icons>
                    <text>全部展开</text>
                </button>
                <button class="toolbar-btn" @click="collapseAll">
                    <uni-icons type="arrowup" size="16" color="#3b82f6"></uni-icons>
                    <text>全部收起</text>
                </button>
            </view>

            <!-- 官方指标分类列表 -->
            <view class="category-list" v-if="CommHealthIndicatorTypeList.length > 0">
                <view class="category-item" v-for="(category, index) in CommHealthIndicatorTypeList" :key="category.Id">
                    <!-- 分类头部 -->
                    <view class="category-header" @click="toggleCategory(index)">
                        <!-- 分类图标 -->
                        <view class="category-icon">
                            <uni-icons type="heart" size="22" color="#3b82f6"></uni-icons>
                        </view>

                        <!-- 分类信息 -->
                        <view class="category-info">
                            <view class="category-name">{{ category.Name }}</view>
                            <view class="category-count">{{ category.HealthIndicatorDtoList.length }}项指标</view>
                        </view>

                        <!-- 展开箭头 -->
                        <view class="expand-arrow" :class="{ 'expanded': expandedCategories.includes(index) }">
                            <uni-icons type="arrowdown" size="16" color="#666"></uni-icons>
                        </view>
                    </view>

                    <!-- 批量选择模式下的分类全选 -->
                    <view v-if="isBatchMode && expandedCategories.includes(index)" class="category-select-all">
                        <view class="select-all-checkbox" @click.stop="toggleCategorySelectAll(index)">
                            <view class="checkbox" :class="{ 'checked': isCategoryAllSelected(index) }">
                                <uni-icons v-if="isCategoryAllSelected(index)" type="checkmarkempty" size="14" color="#ffffff"></uni-icons>
                            </view>
                            <text class="select-all-text">全选此分类</text>
                        </view>
                    </view>

                    <!-- 子指标列表 -->
                    <view class="indicator-list" v-show="expandedCategories.includes(index)">
                        <view class="indicator-item" 
                            v-for="indicator in getFilteredIndicators(category.HealthIndicatorDtoList)"
                            :key="indicator.Id" 
                            :class="{ 'batch-mode': isBatchMode, 'batch-selected': isBatchSelected(indicator.Id) }"
                            @click="handleIndicatorClick(indicator, index)">
                            <!-- 指标封面图片 -->
                            <view class="indicator-cover">
                                <image v-if="indicator.Cover" :src="indicator.Cover" mode="aspectFill"
                                    class="cover-image" />
                                <view v-else class="cover-placeholder">
                                    <uni-icons type="image" size="20" color="#ccc"></uni-icons>
                                </view>
                            </view>

                            <!-- 指标内容 -->
                            <view class="indicator-content">
                                <view class="indicator-name">{{ indicator.Name }}</view>
                                <view class="indicator-description">{{ indicator.Content }}</view>
                                <view class="indicator-threshold">
                                    <text class="threshold-label">参考值：</text>
                                    <text class="threshold-value">{{ indicator.Threshold }}</text>
                                </view>
                            </view>

                            <!-- 选择按钮 -->
                            <view class="select-btn" :class="{ 'selected': indicator.IsSelected || isBatchSelected(indicator.Id) }">
                                <!-- 批量选择模式 -->
                                <view v-if="isBatchMode" class="batch-checkbox">
                                    <view class="checkbox" :class="{ 'checked': isBatchSelected(indicator.Id) }">
                                        <uni-icons v-if="isBatchSelected(indicator.Id)" type="checkmarkempty" size="14" color="#ffffff"></uni-icons>
                                    </view>
                                </view>
                                <!-- 普通模式 -->
                                <view v-else>
                                    <uni-icons v-if="indicator.IsSelected" type="checkmarkempty" size="18"
                                        color="#ffffff"></uni-icons>
                                    <uni-icons v-else type="plus" size="18" color="#3b82f6"></uni-icons>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 空状态 -->
            <view class="empty-state" v-else>
                <view class="empty-icon">
                    <uni-icons type="info" size="60" color="#ccc"></uni-icons>
                </view>
                <view class="empty-text">暂无官方健康指标</view>
                <view class="empty-description">官方推荐的健康指标将在这里显示</view>
            </view>
        </view>
    </view>
</template>

<script setup>

import { useCommonStore } from '@/store';
import { Post } from '@/utils/http';
import { onLoad, onReady, onShow } from "@dcloudio/uni-app";
import { computed, reactive, ref } from 'vue';

// 获取store
const commonStore = useCommonStore();
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

const TestInfoList = ref([]);

const where = reactive({

});

// 展开的分类索引数组
const expandedCategories = ref([]);
// 搜索关键词
const searchKeyword = ref('');
// 批量选择模式
const isBatchMode = ref(false);
// 批量选择的指标ID集合
const batchSelectedIds = ref(new Set());
// 批量操作统计
const selectedCount = computed(() => batchSelectedIds.value.size);

// 生命周期钩子
onLoad(async (option) => {
});
onShow(async () => {
    GetCommHealthIndicatorTypeListApi()
});

onReady(async () => {

});

// 方法
const goBack = () => {
    // 如果选择了指标，通知主页面刷新
    if (batchSelectedIds.value.size > 0) {
        // 通过页面栈通知主页面刷新
        const pages = getCurrentPages();
        if (pages.length >= 2) {
            const prevPage = pages[pages.length - 2];
            if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === 'function') {
                prevPage.$vm.GetUserHealthIndicatorTypeListApi();
            }
        }
    }
    uni.navigateBack();
};

const CommHealthIndicatorTypeList = ref([]);
//得到官方公开的指标分类
const GetCommHealthIndicatorTypeListApi = async () => {
    let {
        Data: {
            Items
        }
    } = await Post('/HealthIndicatorType/CommUserHealthIndicatorList', {
        IsComm: true
    });
    CommHealthIndicatorTypeList.value = Items;
}

// 切换分类展开状态
const toggleCategory = (index) => {
    const expandIndex = expandedCategories.value.indexOf(index);
    if (expandIndex > -1) {
        // 如果已展开，则收起
        expandedCategories.value.splice(expandIndex, 1);
    } else {
        // 如果未展开，则展开
        expandedCategories.value.push(index);
    }
};

// 全部展开
const expandAll = () => {
    expandedCategories.value = CommHealthIndicatorTypeList.value.map((_, index) => index);
};

// 全部收起
const collapseAll = () => {
    expandedCategories.value = [];
};

// 切换批量选择模式
const toggleBatchMode = () => {
    isBatchMode.value = !isBatchMode.value;
    if (!isBatchMode.value) {
        batchSelectedIds.value.clear();
    }
};

// 确认批量选择
const confirmBatchSelect = () => {
    if (batchSelectedIds.value.size === 0) {
        uni.showToast({
            title: '请先选择指标',
            icon: 'none'
        });
        return;
    }
    batchSelectIndicators();
};

// 取消批量模式
const cancelBatchMode = () => {
    if (batchSelectedIds.value.size > 0) {
        uni.showModal({
            title: '提示',
            content: '取消批量选择将清空已选择的指标，确定取消吗？',
            success: (res) => {
                if (res.confirm) {
                    batchSelectedIds.value.clear();
                    isBatchMode.value = false;
                }
            }
        });
    } else {
        isBatchMode.value = false;
    }
};

// 过滤指标（搜索功能）
const getFilteredIndicators = (indicators) => {
    if (!searchKeyword.value) {
        return indicators;
    }
    const keyword = searchKeyword.value.toLowerCase();
    return indicators.filter(indicator => 
        indicator.Name.toLowerCase().includes(keyword) ||
        (indicator.Content && indicator.Content.toLowerCase().includes(keyword))
    );
};

// 处理搜索
const handleSearch = () => {
    // 搜索时自动展开所有分类
    if (searchKeyword.value) {
        expandAll();
    }
};

// 清空搜索
const clearSearch = () => {
    searchKeyword.value = '';
};

// 处理指标点击
const handleIndicatorClick = (indicator, categoryIndex) => {
    if (isBatchMode.value) {
        // 批量选择模式：切换选择状态
        toggleBatchSelection(indicator.Id);
    } else {
        // 普通模式：直接选择/取消
        selectIndicator(indicator);
    }
};

// 切换批量选择状态
const toggleBatchSelection = (indicatorId) => {
    if (batchSelectedIds.value.has(indicatorId)) {
        batchSelectedIds.value.delete(indicatorId);
    } else {
        batchSelectedIds.value.add(indicatorId);
    }
};

// 检查是否批量选中
const isBatchSelected = (indicatorId) => {
    return batchSelectedIds.value.has(indicatorId);
};

// 检查分类是否全选
const isCategoryAllSelected = (categoryIndex) => {
    const category = CommHealthIndicatorTypeList.value[categoryIndex];
    if (!category || !category.HealthIndicatorDtoList) return false;
    
    const filteredIndicators = getFilteredIndicators(category.HealthIndicatorDtoList);
    if (filteredIndicators.length === 0) return false;
    
    return filteredIndicators.every(indicator => 
        batchSelectedIds.value.has(indicator.Id) || indicator.IsSelected
    );
};

// 切换分类全选
const toggleCategorySelectAll = (categoryIndex) => {
    const category = CommHealthIndicatorTypeList.value[categoryIndex];
    if (!category || !category.HealthIndicatorDtoList) return;
    
    const filteredIndicators = getFilteredIndicators(category.HealthIndicatorDtoList);
    const allSelected = isCategoryAllSelected(categoryIndex);
    
    filteredIndicators.forEach(indicator => {
        if (allSelected) {
            // 取消全选：移除未选择的指标
            if (!indicator.IsSelected) {
                batchSelectedIds.value.delete(indicator.Id);
            }
        } else {
            // 全选：添加未选择的指标
            if (!indicator.IsSelected) {
                batchSelectedIds.value.add(indicator.Id);
            }
        }
    });
};

// 全选当前分类（批量操作栏）
const selectAllInCategory = () => {
    // 找到第一个展开的分类
    if (expandedCategories.value.length > 0) {
        const firstExpandedIndex = expandedCategories.value[0];
        toggleCategorySelectAll(firstExpandedIndex);
    } else {
        uni.showToast({
            title: '请先展开分类',
            icon: 'none'
        });
    }
};

// 批量选择指标
const batchSelectIndicators = async () => {
    if (batchSelectedIds.value.size === 0) return;
    
    uni.showLoading({ title: '添加中...' });
    
    try {
        // 获取所有选中的指标信息
        const selectedIndicators = [];
        CommHealthIndicatorTypeList.value.forEach(category => {
            category.HealthIndicatorDtoList.forEach(indicator => {
                if (batchSelectedIds.value.has(indicator.Id) && !indicator.IsSelected) {
                    selectedIndicators.push(indicator);
                }
            });
        });
        
        // 批量添加
        let successCount = 0;
        let failCount = 0;
        
        for (const indicator of selectedIndicators) {
            try {
                const { Success } = await Post('/HealthIndicator/UserAddCommIndicator', {
                    Name: indicator.Name,
                    Content: indicator.Content,
                    Threshold: indicator.Threshold,
                    HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
                    Cover: indicator.Cover,
                    BelongUserId: UserId.value,
                });
                
                if (Success) {
                    indicator.IsSelected = true;
                    successCount++;
                } else {
                    failCount++;
                }
            } catch (error) {
                failCount++;
                console.error('添加指标失败:', error);
            }
        }
        
        uni.hideLoading();
        
        if (successCount > 0) {
            uni.showToast({
                title: `成功添加 ${successCount} 项指标`,
                icon: 'success',
                duration: 2000
            });
            
            // 通知主页面刷新
            setTimeout(() => {
                const pages = getCurrentPages();
                if (pages.length >= 2) {
                    const prevPage = pages[pages.length - 2];
                    if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === 'function') {
                        prevPage.$vm.GetUserHealthIndicatorTypeListApi();
                    }
                }
            }, 500);
        }
        
        if (failCount > 0) {
            uni.showToast({
                title: `${failCount} 项添加失败`,
                icon: 'none',
                duration: 2000
            });
        }
        
        // 清空批量选择并退出批量模式
        batchSelectedIds.value.clear();
        isBatchMode.value = false;
        
    } catch (error) {
        uni.hideLoading();
        uni.showToast({
            title: '批量添加失败',
            icon: 'error'
        });
    }
};

// 选择具体指标（单个选择）
const selectIndicator = async (indicator) => {
    if (indicator.IsSelected) {
        let { Success } = await Post('/HealthIndicator/UserCancelCommIndicator', {
            Name: indicator.Name,
            BelongUserId: UserId.value,
        });
        if (Success) {
            indicator.IsSelected = false;
            uni.showToast({
                title: `已取消选择：${indicator.Name}`,
                icon: 'none'
            });
            
            // 通知主页面刷新
            const pages = getCurrentPages();
            if (pages.length >= 2) {
                const prevPage = pages[pages.length - 2];
                if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === 'function') {
                    prevPage.$vm.GetUserHealthIndicatorTypeListApi();
                }
            }
        }
    }
    else {
        uni.showLoading({ title: '添加中...' });
        
        let { Success } = await Post('/HealthIndicator/UserAddCommIndicator', {
            Name: indicator.Name,
            Content: indicator.Content,
            Threshold: indicator.Threshold,
            HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
            Cover: indicator.Cover,
            BelongUserId: UserId.value,
        });

        uni.hideLoading();

        if (Success) {
            // 添加成功后，更新该指标的IsSelected状态
            indicator.IsSelected = true;

            uni.showToast({
                title: `已选择：${indicator.Name}`,
                icon: 'success'
            });
            
            // 通知主页面刷新
            const pages = getCurrentPages();
            if (pages.length >= 2) {
                const prevPage = pages[pages.length - 2];
                if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === 'function') {
                    prevPage.$vm.GetUserHealthIndicatorTypeListApi();
                }
            }
        } else {
            uni.showToast({
                title: '添加失败',
                icon: 'error'
            });
        }
    }
};

</script>

<style scoped lang="scss">
/* 页面内容区域 */
.page-content {
    min-height: 100vh;
    background-color: #f5f5f5;
    padding: 20rpx;
}

/* 页面描述区域 */
.page-description {
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 24rpx;
    margin-bottom: 24rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.description-text {
    font-size: 28rpx;
    color: #666666;
    line-height: 1.6;
    text-align: center;
}

/* 分类列表 */
.category-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

/* 分类项 */
.category-item {
    background-color: #ffffff;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

/* 分类头部 */
.category-header {
    display: flex;
    align-items: center;
    padding: 24rpx;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:active {
        background-color: #f8f8f8;
    }
}

/* 分类图标 */
.category-icon {
    width: 52rpx;
    height: 52rpx;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16rpx;
    box-shadow: 0 2rpx 6rpx rgba(59, 130, 246, 0.3);
}

/* 分类信息 */
.category-info {
    flex: 1;
}

.category-name {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 4rpx;
}

.category-count {
    font-size: 24rpx;
    color: #999999;
}

/* 展开箭头 */
.expand-arrow {
    transition: transform 0.3s ease;

    &.expanded {
        transform: rotate(180deg);
    }
}

/* 指标列表 */
.indicator-list {
    border-top: 1rpx solid #f0f0f0;
    background-color: #fafafa;
}

/* 指标项 */
.indicator-item {
    display: flex;
    align-items: center;
    padding: 20rpx 24rpx;
    border-bottom: 1rpx solid #f0f0f0;
    transition: background-color 0.3s ease;

    &:last-child {
        border-bottom: none;
    }

    &:active {
        background-color: #f0f0f0;
    }
}

/* 指标封面 */
.indicator-cover {
    width: 64rpx;
    height: 64rpx;
    border-radius: 12rpx;
    overflow: hidden;
    margin-right: 16rpx;
    background-color: #f5f5f5;
}

.cover-image {
    width: 100%;
    height: 100%;
}

.cover-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f0f0f0;
}

/* 指标内容 */
.indicator-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.indicator-name {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 6rpx;
}

.indicator-description {
    font-size: 24rpx;
    color: #666666;
    line-height: 1.4;
    margin-bottom: 8rpx;
}

.indicator-threshold {
    font-size: 22rpx;
    display: flex;
    align-items: center;
}

.threshold-label {
    color: #999999;
    margin-right: 4rpx;
}

.threshold-value {
    color: #3b82f6;
    font-weight: 600;
}

/* 选择按钮 */
.select-btn {
    width: 48rpx;
    height: 48rpx;
    border: 2rpx solid #3b82f6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    transition: all 0.3s ease;

    &:active {
        background-color: #3b82f6;
        transform: scale(0.9);
    }

    /* 已选择状态样式 */
    &.selected {
        background-color: #3b82f6;
        border-color: #3b82f6;
    }
}

/* 空状态 */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80rpx 24rpx;
    text-align: center;
}

.empty-icon {
    margin-bottom: 24rpx;
    opacity: 0.6;
}

.empty-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #999999;
    margin-bottom: 12rpx;
}

.empty-description {
    font-size: 26rpx;
    color: #cccccc;
    line-height: 1.5;
}

/* 搜索栏样式 */
.search-section {
    margin-bottom: 24rpx;
}

.search-box {
    display: flex;
    align-items: center;
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 20rpx 24rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
    gap: 12rpx;
}

.search-input {
    flex: 1;
    font-size: 28rpx;
    color: #333333;
    border: none;
    outline: none;
}

.search-clear {
    padding: 4rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* 操作栏样式 */
.action-toolbar,
.batch-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #ffffff;
    border-radius: 16rpx;
    padding: 20rpx 24rpx;
    margin-bottom: 24rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.batch-info {
    display: flex;
    align-items: center;
}

.batch-text {
    font-size: 28rpx;
    font-weight: 600;
    color: #3b82f6;
}

.batch-actions {
    display: flex;
    gap: 16rpx;
}

.batch-btn {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
    background-color: #f0f0f0;
    color: #666666;
    border: none;
    
    &.primary {
        background-color: #3b82f6;
        color: #ffffff;
    }
    
    &.cancel {
        background-color: #f0f0f0;
        color: #666666;
    }
}

.toolbar-btn {
    display: flex;
    align-items: center;
    gap: 6rpx;
    padding: 8rpx 16rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
    background-color: #f0f9ff;
    color: #3b82f6;
    border: 1rpx solid #3b82f6;
}

/* 分类全选样式 */
.category-select-all {
    padding: 16rpx 24rpx;
    background-color: #f8f9fa;
    border-top: 1rpx solid #f0f0f0;
}

.select-all-checkbox {
    display: flex;
    align-items: center;
    gap: 12rpx;
}

.checkbox {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    border: 2rpx solid #3b82f6;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    transition: all 0.3s ease;

    &.checked {
        background-color: #3b82f6;
        border-color: #3b82f6;
    }
}

.select-all-text {
    font-size: 26rpx;
    color: #333333;
    font-weight: 500;
}

.batch-checkbox {
    display: flex;
    align-items: center;
    justify-content: center;
}

/* 批量选择模式下的指标项样式 */
.indicator-item.batch-mode {
    cursor: pointer;
    
    &.batch-selected {
        background-color: #eff6ff;
    }
}
</style>
