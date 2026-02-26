<template>
    <view>
        <!-- 导航栏 -->
        <uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar left-icon="left"
            left-text="返回" @clickLeft="goBack" title="健康指标" />

        <!-- 页面内容 -->
        <view class="page-content">
            <!-- 顶部入口区域 -->
            <view class="entry-section">
                <!-- 左侧卡片组 -->
                <view class="left-cards">
                    <!-- 官方选择指标入口 -->
                    <view class="entry-card small primary" @click="goToOfficialIndicators">
                        <!-- 卡片图标 -->
                        <view class="entry-icon">
                            <image :src="selectIcon" class="icon-image" mode="aspectFit"></image>
                        </view>
                        <!-- 卡片内容 -->
                        <view class="entry-content">
                            <view class="entry-title">官方选择指标</view>
                            <view class="entry-subtitle">从官方推荐的健康指标中选择</view>
                        </view>
                        <!-- 箭头图标 -->
                        <view class="entry-arrow">
                            <uni-icons type="arrowright" size="14" color="#ffffff"></uni-icons>
                        </view>
                    </view>

                    <!-- 自主添加指标入口 -->
                    <view class="entry-card small secondary" @click="goToCustomIndicators">
                        <!-- 卡片图标 -->
                        <view class="entry-icon">
                            <image :src="addIcon" class="icon-image" mode="aspectFit"></image>
                        </view>
                        <!-- 卡片内容 -->
                        <view class="entry-content">
                            <view class="entry-title">自主添加指标</view>
                            <view class="entry-subtitle">创建个性化的健康指标</view>
                        </view>
                        <!-- 箭头图标 -->
                        <view class="entry-arrow">
                            <uni-icons type="arrowright" size="14" color="#ffffff"></uni-icons>
                        </view>
                    </view>
                </view>

                <!-- 右侧大卡片 -->
                <view class="right-card">
                    <!-- 我的填写记录入口 -->
                    <view class="entry-card large tertiary" @click="goToRecordList">
                        <!-- 卡片图标 -->
                        <view class="entry-icon-large">
                            <image :src="recordIcon" class="icon-image-large" mode="aspectFit"></image>
                        </view>
                        <!-- 卡片内容 -->
                        <view class="entry-content-large">
                            <view class="entry-title-large">我的填写</view>
                            <view class="entry-subtitle-large">查看历史健康数据记录</view>
                        </view>
                        <!-- 箭头图标 -->
                        <view class="entry-arrow">
                            <uni-icons type="arrowright" size="16" color="#ffffff"></uni-icons>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 健康指标列表区域 -->
            <view v-if="UserHealthIndicatorTypeList.length > 0" class="indicator-section">
                <!-- 标题区域 -->
                <view class="section-header">
                    <view class="section-title-section">
                        <view class="title-line"></view>
                        <text class="section-title-text">我的健康指标</text>
                        <view class="title-line"></view>
                    </view>
                </view>

                <!-- 选择状态提示 -->
                <view v-if="isSelectionMode" class="selection-status">
                    <view class="status-info">
                        <uni-icons type="info" size="16" color="#3b82f6"></uni-icons>
                        <text class="status-text">已选择 {{ selectedIndicators.length }} 项指标</text>
                    </view>
                    <view class="selection-actions">
                        <button class="batch-action-btn" @click="selectAllIndicators">
                            <uni-icons type="checkmarkempty" size="14" color="#ffffff"></uni-icons>
                            <text class="btn-text">全选</text>
                        </button>
                        <button class="batch-action-btn" @click="clearSelection">
                            <uni-icons type="close" size="14" color="#ffffff"></uni-icons>
                            <text class="btn-text">清空</text>
                        </button>
                        <button v-if="selectedIndicators.length > 0" class="batch-record-btn" @click="goToBatchRecord">
                            <uni-icons type="compose" size="14" color="#ffffff"></uni-icons>
                            <text class="btn-text">批量录入</text>
                        </button>
                    </view>
                </view>

                <!-- 指标分类列表 -->
                <view v-for="(category, categoryIndex) in UserHealthIndicatorTypeList" :key="category.Id"
                    class="category-wrapper">
                    <!-- 分类卡片 -->
                    <view class="category-card">
                        <!-- 分类标题 -->
                        <view class="category-title-section">
                            <view class="title-line"></view>
                            <text class="category-title-text">{{ category.Name }}</text>
                            <view class="title-line"></view>
                        </view>

                        <!-- 指标列表 -->
                        <view class="indicators-list">
                            <view v-for="(indicator, indicatorIndex) in category.HealthIndicatorDtoList" :key="indicator.Id"
                                class="indicator-item"
                                :class="{ 'selected': isIndicatorSelected(indicator.Id), 'selection-mode': isSelectionMode }"
                                @click="goToIndicatorDetail(indicator)">
                                <!-- 选择状态指示器 -->
                                <view v-if="isSelectionMode" class="selection-indicator">
                                    <view class="checkbox" :class="{ 'checked': isIndicatorSelected(indicator.Id) }">
                                        <uni-icons v-if="isIndicatorSelected(indicator.Id)" type="checkmarkempty" size="16"
                                            color="#ffffff"></uni-icons>
                                    </view>
                                </view>

                                <!-- 指标左侧信息 -->
                                <view class="indicator-left">
                                    <!-- 指标图标 -->
                                    <view class="indicator-icon">
                                        <image v-if="indicator.Cover" :src="indicator.Cover" class="icon-image" mode="aspectFit">
                                        </image>
                                        <view v-else class="icon-placeholder">
                                            <text class="icon-emoji">{{ getIndicatorEmoji(indicator.Name) }}</text>
                                        </view>
                                    </view>

                                    <!-- 指标信息 -->
                                    <view class="indicator-info">
                                        <view class="indicator-name-row">
                                            <text class="indicator-name">{{ indicator.Name }}</text>
                                            <view class="threshold-tag">
                                                <text class="tag-text">{{ indicator.Threshold }}</text>
                                            </view>
                                        </view>
                                        <text class="indicator-content" v-if="indicator.Content">{{ indicator.Content }}</text>
                                    </view>
                                </view>

                                <!-- 右侧操作 -->
                                <view v-if="!isSelectionMode" class="indicator-right">
                                    <uni-icons type="arrowright" size="16" color="#cccccc"></uni-icons>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 空状态 -->
            <view v-else class="empty-state">
                <view class="empty-icon">
                    <uni-icons type="list" size="60" color="#cccccc"></uni-icons>
                </view>
                <view class="empty-text">暂无健康指标</view>
                <view class="empty-subtitle">点击上方按钮添加您的第一个健康指标</view>
            </view>

        </view>
    </view>
</template>

<script setup>

import { useCommonStore } from '@/store';
import { Post } from '@/utils/http';
import { onLoad, onReady, onShow } from "@dcloudio/uni-app";
import { computed, reactive, ref } from 'vue';
import addIcon from "@/assets/添加.png";
import selectIcon from "@/assets/选择.png";
import recordIcon from "@/assets/记录.png";

// 获取store
const commonStore = useCommonStore();
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)



const TestInfoList = ref([]);

const where = reactive({

});

// 生命周期钩子
onLoad(async (option) => {
});
onShow(async () => {

    GetUserHealthIndicatorTypeListApi();
});

onReady(async () => {


});
const UserHealthIndicatorTypeList = ref([]);
// 清单管理
const selectedIndicators = ref([]); // 已选择的指标清单
const isSelectionMode = ref(false); // 是否在选择模式

//得到用户的指标分类
const GetUserHealthIndicatorTypeListApi = async () => {
    let {
        Data: {
            Items
        }
    } = await Post('/HealthIndicatorType/UserHealthIndicatorList', {
        BelongUserId: UserId.value
    });
    UserHealthIndicatorTypeList.value = Items;
}

//移除指标
const UserRemoveIndicatorApi = async (Id) => {
    let { Success } = await Post('/HealthIndicator/UserRemoveIndicator', {
        Id: Id
    });
    if (Success) {
        await GetUserHealthIndicatorTypeListApi();
    }
}



// 返回上一页
const goBack = () => {
    uni.navigateBack();
};

// 跳转到健康指标归类页面
const goToHealthCategory = () => {

    uni.navigateTo({
        url: '/pages/Front/HealthIndicatorTypeList'
    });
};

// 跳转到官方选择指标页面
const goToOfficialIndicators = () => {
    uni.navigateTo({
        url: '/pages/Front/CommHealthIndicatorTypeList'
    });
};

// 跳转到自主添加指标页面
const goToCustomIndicators = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthIndicatorForm?Id='
    });
};

// 跳转到我的填写记录页面
const goToRecordList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthIndicatorRecordList'
    });
};

// 跳转到指标详情页面
const goToIndicatorDetail = (indicator) => {
    // 直接显示操作选择框
    showActionModal(indicator);
};

// 切换指标选择状态
const toggleIndicatorSelection = (indicator) => {
    const index = selectedIndicators.value.findIndex(item => item.Id === indicator.Id);
    if (index > -1) {
        // 已选择，移除
        selectedIndicators.value.splice(index, 1);
    } else {
        // 未选择，添加
        selectedIndicators.value.push({
            Id: indicator.Id,
            Name: indicator.Name,
            HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
            HealthIndicatorTypeName: getUserIndicatorTypeName(indicator.HealthIndicatorTypeId),
            Threshold: indicator.Threshold,
            Content: indicator.Content,
            Cover: indicator.Cover
        });
    }
};

// 检查指标是否已选择
const isIndicatorSelected = (indicatorId) => {
    return selectedIndicators.value.some(item => item.Id === indicatorId);
};

// 获取指标分类名称
const getUserIndicatorTypeName = (typeId) => {
    const type = UserHealthIndicatorTypeList.value.find(item => item.Id === typeId);
    return type ? type.Name : '';
};

// 获取指标对应的emoji图标
const getIndicatorEmoji = (indicatorName) => {
    const emojiMap = {
        '体重': '⚖️',
        '血糖': '🩸',
        '血压': '💓',
        '心率': '❤️',
        '体温': '🌡️',
        '步数': '👟',
        '睡眠': '😴',
        '水分': '💧',
        '运动': '⚽',
        '身高': '📏',
        'BMI': '📊',
        '胆固醇': '🧪',
        '血红蛋白': '🩺'
    };
    
    if (!indicatorName) return '📊';
    
    for (const [key, emoji] of Object.entries(emojiMap)) {
        if (indicatorName.includes(key)) {
            return emoji;
        }
    }
    return '📊';
};

// 切换选择模式
const toggleSelectionMode = () => {
    isSelectionMode.value = !isSelectionMode.value;
    if (!isSelectionMode.value) {
        // 退出选择模式时清空选择
        selectedIndicators.value = [];
    }
};

// 全选所有指标
const selectAllIndicators = () => {
    selectedIndicators.value = [];
    UserHealthIndicatorTypeList.value.forEach(category => {
        if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
            category.HealthIndicatorDtoList.forEach(indicator => {
                // 检查是否已选择
                if (!selectedIndicators.value.some(item => item.Id === indicator.Id)) {
                    selectedIndicators.value.push({
                        Id: indicator.Id,
                        Name: indicator.Name,
                        HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
                        HealthIndicatorTypeName: getUserIndicatorTypeName(indicator.HealthIndicatorTypeId),
                        Threshold: indicator.Threshold,
                        Content: indicator.Content,
                        Cover: indicator.Cover
                    });
                }
            });
        }
    });
    
    uni.showToast({
        title: `已全选 ${selectedIndicators.value.length} 项`,
        icon: 'none',
        duration: 1500
    });
};

// 清空选择
const clearSelection = () => {
    selectedIndicators.value = [];
    uni.showToast({
        title: '已清空选择',
        icon: 'none',
        duration: 1500
    });
};

// 跳转到批量录入页面
const goToBatchRecord = () => {
    if (selectedIndicators.value.length === 0) {
        uni.showToast({
            title: '请先选择指标',
            icon: 'none'
        });
        return;
    }

    // 将选择的指标数据传递到录入页面

    uni.setStorageSync('selectedIndicators', JSON.stringify(selectedIndicators.value));
    uni.navigateTo({
        url: `/pages/Front/BatchRecordForm?`
    });
};

// 显示操作选择框
const showActionModal = (indicator) => {
    uni.showActionSheet({
        itemList: ['添加数据', '修改指标', '删除指标'],
        itemColor: '#333333',
        success: (res) => {
            if (res.tapIndex === 0) {
                // 添加数据
                goToAddRecord(indicator);
            } else if (res.tapIndex === 1) {
                // 修改指标
                editIndicator(indicator);
            } else if (res.tapIndex === 2) {
                // 删除指标
                confirmDeleteIndicator(indicator);
            }
        }
    });
};

// 跳转到添加数据页面
const goToAddRecord = (indicator) => {
    // 将单个指标转换为数组格式，传递给批量录入页面
    const indicatorData = [{
        Id: indicator.Id,
        Name: indicator.Name,
        HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
        HealthIndicatorTypeName: getUserIndicatorTypeName(indicator.HealthIndicatorTypeId),
        Threshold: indicator.Threshold,
        Content: indicator.Content,
        Cover: indicator.Cover
    }];
    
    // 存储到本地，供批量录入页面使用
    uni.setStorageSync('selectedIndicators', JSON.stringify(indicatorData));
    
    // 跳转到批量录入页面
    uni.navigateTo({
        url: '/pages/Front/BatchRecordForm'
    });
};

// 编辑指标
const editIndicator = (indicator) => {
    uni.navigateTo({
        url: `/pages/Front/HealthIndicatorForm?Id=${indicator.Id}`
    });
};

// 确认删除指标
const confirmDeleteIndicator = (indicator) => {
    uni.showModal({
        title: '确认删除',
        content: `确定要删除指标"${indicator.Name}"吗？此操作不可恢复。`,
        confirmText: '删除',
        confirmColor: '#F44336',
        cancelText: '取消',
        success: async (res) => {
            if (res.confirm) {
                try {
                    await UserRemoveIndicatorApi(indicator.Id);
                    uni.showToast({
                        title: '删除成功',
                        icon: 'success'
                    });
                } catch (error) {
                    uni.showToast({
                        title: '删除失败',
                        icon: 'error'
                    });
                }
            }
        }
    });
};

const GetHealthIndicatorListApi = async () => {
    let {
        Data: {
            Items
        }
    } = await Post('/HealthIndicator/List', where);
    HealthIndicatorList.value = Items;
}
// 删除
const ShowDeleteModal = async (Id) => {
    uni.showModal({
        title: '提示',
        content: '确认删除该测试信息吗？',
        success: async (res) => {
            if (res.confirm) {
                const { Success } = await Post(`/HealthIndicator/Delete`, { Id: Id });
                if (Success) {
                    await GetHealthIndicatorListApi();
                    uni.showToast({
                        title: '删除成功',
                        icon: 'success'
                    });
                }
            }
        }
    })
};

</script>

<style scoped lang="scss">
/* 页面内容区域 */
.page-content {
    padding: 10rpx 24rpx 120rpx;
    min-height: 100vh;
    background: linear-gradient(180deg, #fef2f2 0%, #ffffff 100%);
}

/* 顶部入口区域 */
.entry-section {
    display: flex;
    gap: 16rpx;
    margin-bottom: 32rpx;
    height: 280rpx;
    /* 固定高度 */
    background: #ffffff;
    border-radius: 24rpx;
    padding: 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

/* 左侧卡片组 */
.left-cards {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
    flex: 1;
}

/* 右侧大卡片 */
.right-card {
    flex: 1;
    height: 100%;
}

/* 入口卡片通用样式 */
.entry-card {
    display: flex;
    align-items: center;
    border-radius: 20rpx;
    padding: 24rpx 20rpx;
    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    border: 1rpx solid #bae6fd;
    box-shadow: 0 2rpx 12rpx rgba(59, 130, 246, 0.15);
    transition: all 0.3s ease;

    /* 点击效果 */
    &:active {
        transform: scale(0.98);
        box-shadow: 0 1rpx 8rpx rgba(59, 130, 246, 0.2);
    }

    /* 主色调卡片 - 官方选择指标 */
    &.primary {
        background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
        border-color: #93c5fd;

        .entry-title {
            color: #1e40af;
        }

        .entry-arrow uni-icons {
            color: #3b82f6 !important;
        }
    }

    /* 副色调卡片 - 自主添加指标 */
    &.secondary {
        background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
        border-color: #86efac;

        .entry-title {
            color: #166534;
        }

        .entry-arrow uni-icons {
            color: #22c55e !important;
        }
    }

    /* 第三色调卡片 - 我的填写记录 */
    &.tertiary {
        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        border-color: #fcd34d;

        .entry-icon-large {
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
        }

        .entry-title-large {
            color: #92400e;
        }

        .entry-arrow uni-icons {
            color: #f59e0b !important;
        }
    }

    /* 小卡片样式 */
    &.small {
        padding: 20rpx 16rpx;
        height: 132rpx;
        /* 固定高度，保证两个小卡片总高度等于大卡片 */

        .entry-icon {
            width: 48rpx;
            height: 48rpx;
            margin-right: 12rpx;
        }

        .entry-content {
            .entry-title {
                font-size: 26rpx;
                font-weight: 600;
                margin-bottom: 4rpx;
            }

            .entry-subtitle {
                font-size: 20rpx;
                opacity: 0.9;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
        }

        .entry-arrow {
            margin-left: 8rpx;
        }
    }

    /* 大卡片样式 */
    &.large {
        padding: 24rpx 20rpx;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .entry-icon-large {
            width: 64rpx;
            height: 64rpx;
            margin-right: 16rpx;
        }

        .entry-content-large {
            flex: 1;

            .entry-title-large {
                font-size: 30rpx;
                font-weight: 600;
                margin-bottom: 8rpx;
            }

            .entry-subtitle-large {
                font-size: 24rpx;
                opacity: 0.9;
                line-height: 1.4;
            }
        }

        .entry-arrow {
            margin-left: 12rpx;
        }
    }
}

/* 入口图标容器 */
.entry-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16rpx;
    background: rgba(255, 255, 255, 0.8);
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);

    .icon-image {
        width: 36rpx;
        height: 36rpx;
    }
}

/* 大卡片图标容器 */
.entry-icon-large {
    width: 64rpx;
    height: 64rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16rpx;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);

    .icon-image-large {
        width: 40rpx;
        height: 40rpx;
    }
}

/* 入口内容区域 */
.entry-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

/* 大卡片内容区域 */
.entry-content-large {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

/* 入口主标题 */
.entry-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 4rpx;
    line-height: 1.4;
}

/* 大卡片主标题 */
.entry-title-large {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 4rpx;
    line-height: 1.4;
}

/* 入口副标题 */
.entry-subtitle {
    font-size: 22rpx;
    color: #666666;
    line-height: 1.5;
}

/* 大卡片副标题 */
.entry-subtitle-large {
    font-size: 26rpx;
    color: #666666;
    line-height: 1.5;
}

/* 入口箭头 */
.entry-arrow {
    margin-left: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}



/* 卡片图标容器 */
.card-icon {
    width: 80rpx;
    height: 80rpx;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 24rpx;
    box-shadow: 0 4rpx 8rpx rgba(59, 130, 246, 0.3);
}

/* 卡片内容区域 */
.card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

/* 卡片主标题 */
.card-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 8rpx;
    line-height: 1.4;
}

/* 卡片副标题 */
.card-subtitle {
    font-size: 26rpx;
    color: #888888;
    line-height: 1.5;
}

/* 卡片箭头 */
.card-arrow {
    margin-left: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* 健康指标区域样式 */
.indicator-section {
    margin-top: 16rpx;
}

/* 标题和操作区域 */
.section-header {
    margin-bottom: 32rpx;
    padding: 0;
}

.section-title-section {
    display: flex;
    align-items: center;
    justify-content: center;
}

.section-title-text {
    font-size: 36rpx;
    font-weight: 600;
    color: #333333;
    margin: 0 20rpx;
}

.title-line {
    width: 60rpx;
    height: 2rpx;
    background: linear-gradient(90deg, transparent 0%, #60a5fa 100%);
    
    &:last-child {
        background: linear-gradient(90deg, #60a5fa 0%, transparent 100%);
    }
}

.section-actions {
    display: flex;
    gap: 16rpx;
}

/* 选择状态提示 */
.selection-status {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 24rpx;
    background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
    border-radius: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(59, 130, 246, 0.15);
    margin: 0 0 24rpx 0;
    border: 1rpx solid #bfdbfe;
}

.status-info {
    display: flex;
    align-items: center;
}

.status-text {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    margin-left: 8rpx;
}

.selection-actions {
    display: flex;
    gap: 12rpx;
    align-items: center;
}

.batch-action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6rpx;
    padding: 8rpx 16rpx;
    border-radius: 24rpx;
    font-size: 24rpx;
    font-weight: 500;
    color: #ffffff;
    background-color: #60a5fa;
    box-shadow: 0 2rpx 8rpx rgba(96, 165, 250, 0.3);
    transition: background-color 0.3s ease;

    &:active {
        background-color: #3b82f6;
    }
}

.batch-record-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6rpx;
    padding: 8rpx 16rpx;
    border-radius: 24rpx;
    font-size: 24rpx;
    font-weight: 500;
    color: #ffffff;
    background-color: #3b82f6;
    box-shadow: 0 2rpx 8rpx rgba(59, 130, 246, 0.3);
    transition: background-color 0.3s ease;

    &:active {
        background-color: #2563eb;
    }
}

/* 操作按钮样式 */
.action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6rpx;
    padding: 8rpx 16rpx;
    border-radius: 24rpx;
    font-size: 24rpx;
    font-weight: 500;
    color: #ffffff;
    background-color: #3b82f6;
    box-shadow: 0 2rpx 8rpx rgba(59, 130, 246, 0.3);
    transition: background-color 0.3s ease;

    &:active {
        background-color: #2563eb;
    }

    &.select-btn {
        background: linear-gradient(135deg, #3b82f6, #2563eb);
    }

    &.clear-btn {
        background: linear-gradient(135deg, #FF9800, #F57C00);
    }

    &.cancel-btn {
        background: linear-gradient(135deg, #F44336, #D32F2F);
    }
}

.btn-text {
    font-size: 24rpx;
    font-weight: 500;
}

/* 分类包装器 */
.category-wrapper {
    margin-bottom: 32rpx;
}

/* 分类卡片 */
.category-card {
    background: #ffffff;
    border-radius: 24rpx;
    padding: 32rpx 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    margin-bottom: 24rpx;
}

/* 分类标题区域 */
.category-title-section {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 32rpx;
}

.title-line {
    width: 60rpx;
    height: 2rpx;
    background: linear-gradient(90deg, transparent 0%, #60a5fa 100%);
    
    &:last-child {
        background: linear-gradient(90deg, #60a5fa 0%, transparent 100%);
    }
}

.category-title-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    margin: 0 20rpx;
}

/* 指标列表 */
.indicators-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

/* 指标项 */
.indicator-item {
    display: flex;
    align-items: center;
    padding: 24rpx;
    background: #fafafa;
    border-radius: 16rpx;
    transition: all 0.3s ease;
    position: relative;
    border: 1rpx solid #f0f0f0;

    &:active {
        background-color: #f5f5f5;
        transform: scale(0.98);
    }

    /* 选择模式下的样式 */
    &.selection-mode {
        background-color: #f0f9ff;
        border-color: #dbeafe;
    }

    /* 已选择状态 */
    &.selected {
        background-color: #e0f2fe;
        border-color: #7dd3fc;
    }
}

/* 选择状态指示器 */
.selection-indicator {
    position: absolute;
    top: 24rpx;
    left: 20rpx;
    z-index: 1;
}

.checkbox {
    width: 40rpx;
    height: 40rpx;
    border-radius: 50%;
    border: 2rpx solid #3b82f6;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;

    &.checked {
        background-color: #3b82f6;
        border-color: #3b82f6;
    }
}

/* 指标左侧区域 */
.indicator-left {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 20rpx;
}

/* 指标图标容器 */
.indicator-icon {
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
    border-radius: 16rpx;
    flex-shrink: 0;
}

.icon-image {
    width: 60rpx;
    height: 60rpx;
    border-radius: 12rpx;
}

.icon-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon-emoji {
    font-size: 40rpx;
}

/* 指标信息区域 */
.indicator-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
}

.indicator-name-row {
    display: flex;
    align-items: center;
    gap: 12rpx;
    flex-wrap: wrap;
}

.indicator-name {
    font-size: 30rpx;
    font-weight: 600;
    color: #333333;
    line-height: 1.4;
}

/* 阈值标签 */
.threshold-tag {
    background: linear-gradient(135deg, #86efac 0%, #4ade80 100%);
    border-radius: 20rpx;
    padding: 4rpx 12rpx;
    flex-shrink: 0;
}

.tag-text {
    font-size: 22rpx;
    color: #ffffff;
    font-weight: 500;
}

.indicator-content {
    font-size: 24rpx;
    color: #666666;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

/* 指标右侧区域 */
.indicator-right {
    margin-left: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

/* 空状态样式 */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 120rpx 40rpx;
    text-align: center;
}

.empty-icon {
    margin-bottom: 24rpx;
    opacity: 0.6;
}

.empty-text {
    font-size: 32rpx;
    font-weight: 500;
    color: #666666;
    margin-bottom: 12rpx;
}

.empty-subtitle {
    font-size: 26rpx;
    color: #999999;
    line-height: 1.5;
}

</style>