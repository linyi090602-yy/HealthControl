<template>
    <view>
        <!-- 导航栏 -->
        <uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar left-icon="left"
            left-text="返回" @clickLeft="goBack" title="我的饮食记录" />

        <!-- 饮食记录列表内容区域 -->
        <view class="content-wrapper">
            <!-- 日历组件 -->
            <view class="calendar-container">
                <uni-calendar :selected="selectedDates" @change="onDateChange" :lunar="false" :start-date="startDate"
                    :end-date="endDate" />
            </view>

            <!-- 选中日期显示 -->
            <view class="selected-date-card">
                <view class="date-icon">📅</view>
                <text class="date-text">{{ selectedDateText }}</text>
            </view>

            <!-- 饮食记录列表 -->
            <view class="diet-records-container" v-if="DietRecordList.length > 0">
                <!-- 遍历每个时段（早餐、午餐、晚餐等） -->
                <view class="meal-section" v-for="(mealGroup, index) in DietRecordList" :key="index">
                    <!-- 时段标题 -->
                    <view class="meal-header">
                        <view class="meal-title-row">
                            <view class="meal-title-left">
                                <text class="meal-icon">{{ getMealIcon(mealGroup.DateType) }}</text>
                                <text class="meal-name">{{ mealGroup.DateType }}</text>
                            </view>
                            <view class="meal-calories-badge">
                                <text class="calories-value">{{ mealGroup.TotalCalories }}</text>
                                <text class="calories-unit">千卡</text>
                            </view>
                        </view>
                        <view class="nutrition-info">
                            <view class="nutrition-tag protein">
                                <text class="nutrition-label">蛋白质</text>
                                <text class="nutrition-value">{{ mealGroup.TotalProtein }}g</text>
                            </view>
                            <view class="nutrition-tag carb">
                                <text class="nutrition-label">碳水</text>
                                <text class="nutrition-value">{{ mealGroup.TotalCarbohydrates }}g</text>
                            </view>
                            <view class="nutrition-tag fat">
                                <text class="nutrition-label">脂肪</text>
                                <text class="nutrition-value">{{ mealGroup.TotalFat }}g</text>
                            </view>
                        </view>
                    </view>

                    <!-- 该时段的食物记录 -->
                    <view class="food-records">
                        <view class="food-item" v-for="record in mealGroup.DietRecords" :key="record.Id">
                            <view class="food-info">
                                <view class="food-image-wrapper">
                                    <image class="food-image" :src="record.FoodDto.Cover" mode="aspectFill"></image>
                                </view>
                                <view class="food-details">
                                    <text class="food-name">{{ record.FoodDto.Name }}</text>
                                    <view class="food-meta">
                                        <text class="food-unit">{{ record.RecordValue }}{{ record.FoodUnitDto.UnitName }}</text>
                                        <text class="food-separator">·</text>
                                        <text class="food-calories">{{ record.FoodUnitDto.Calories }}千卡</text>
                                    </view>
                                    <text class="food-time">{{ formatTime(record.RecordTime) }}</text>
                                </view>
                            </view>
                            <view class="food-actions" @click.stop="ShowDeleteModal(record.Id)">
                                <uni-icons type="trash" size="18" color="#ff6b6b"></uni-icons>
                            </view>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 空状态 -->
            <view class="empty-state" v-else>
                <view class="empty-icon-wrapper">
                    <text class="empty-icon">🍽️</text>
                </view>
                <text class="empty-text">该日期暂无饮食记录</text>
                <text class="empty-hint">点击右下角按钮添加记录</text>
            </view>
            
            <view class="bottom-spacer"></view>
        </view>

        <!-- 浮动添加按钮 -->
        <view class="floating-add-btn" @click="goToAddRecord">
            <uni-icons type="plus" size="24" color="#fff"></uni-icons>
            <text class="btn-text">添加</text>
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

// 日历相关数据
const selectedDates = ref([]);
const selectedDate = ref(new Date());
const startDate = ref('2020-01-01');
const endDate = ref('2030-12-31');

// 计算选中日期的显示文本
const selectedDateText = computed(() => {
    const date = selectedDate.value;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}年${month}月${day}日`;
});

// 格式化日期为API需要的时间范围格式
const formatDateRangeForApi = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    // 返回当天的开始和结束时间
    const startTime = `${year}-${month}-${day} 00:00:00`;
    const endTime = `${year}-${month}-${day} 23:59:59`;

    return [startTime, endTime];
};

const TestInfoList = ref([]);

const where = reactive({
    RecordUserId: UserId.value,
    RecordTimeRange: formatDateRangeForApi(selectedDate.value), // 修改为时间范围参数
});

// 日历日期改变事件
const onDateChange = (event) => {
    const { fulldate } = event;
    selectedDate.value = new Date(fulldate);
    selectedDates.value = [{ date: fulldate, info: '选中' }];

    // 更新查询条件中的时间范围
    where.RecordTimeRange = formatDateRangeForApi(selectedDate.value);

    // 重新获取数据
    GetDietRecordListApi();
};

// 生命周期钩子
onLoad(async (option) => {
    // 初始化选中今天的日期
    const today = new Date();
    selectedDate.value = today;
    const todayFormatted = formatDateRangeForApi(today)[0].split(' ')[0]; // 获取日期部分用于日历显示
    selectedDates.value = [{ date: todayFormatted, info: '选中' }];
    where.RecordTimeRange = formatDateRangeForApi(today);
});

onShow(async () => {
    GetDietRecordListApi();
});

onReady(async () => {

});

// 方法
const goBack = () => {
    uni.navigateBack();
};

// 跳转到添加记录页面
const goToAddRecord = () => {
    uni.navigateTo({
        url: '/pages/Front/FoodList'
    });
};

const DietRecordList = ref([])
const GetDietRecordListApi = async () => {
    let {
        Data
    } = await Post('/DietRecord/DietRecordByDay', where);
    DietRecordList.value = Data || [];
}

// 删除
const ShowDeleteModal = async (Id) => {
    uni.showModal({
        title: '提示',
        content: '确认删除该饮食记录吗？',
        success: async (res) => {
            if (res.confirm) {
                const { Success } = await Post(`/DietRecord/Delete`, { Id: Id });
                if (Success) {
                    await GetDietRecordListApi();
                    uni.showToast({
                        title: '删除成功',
                        icon: 'success'
                    });
                }
            }
        }
    })
};

// 格式化时间
const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
};

// 获取时段图标
const getMealIcon = (mealType) => {
    const iconMap = {
        '早餐': '🌅',
        '午餐': '☀️',
        '晚餐': '🌙',
        '加餐': '🍎',
        '夜宵': '🌃'
    };
    return iconMap[mealType] || '🍽️';
};

</script>

<style scoped lang="scss">
/* 内容容器样式 */
.content-wrapper {
    padding: 20rpx;
    padding-bottom: 180rpx;
    min-height: 100vh;
    background: linear-gradient(180deg, #fef2f2 0%, #ffffff 100%);
}

/* 日历容器样式 */
.calendar-container {
    background-color: #fff;
    border-radius: 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    overflow: hidden;
    margin-bottom: 20rpx;
}

/* 选中日期显示卡片 */
.selected-date-card {
    display: flex;
    align-items: center;
    padding: 24rpx 32rpx;
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    border-radius: 20rpx;
    margin-bottom: 24rpx;
    box-shadow: 0 4rpx 12rpx rgba(59, 130, 246, 0.3);
}

.date-icon {
    font-size: 32rpx;
    margin-right: 16rpx;
}

.date-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
}

/* 饮食记录容器 */
.diet-records-container {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
}

/* 用餐时段样式 */
.meal-section {
    background-color: #fff;
    border-radius: 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    overflow: hidden;
    border: 1rpx solid #f0f0f0;
}

.meal-header {
    padding: 32rpx;
    background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
    border-bottom: 1rpx solid #f0f0f0;
}

.meal-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.meal-title-left {
    display: flex;
    align-items: center;
    gap: 12rpx;
}

.meal-icon {
    font-size: 36rpx;
}

.meal-name {
    font-size: 36rpx;
    font-weight: 600;
    color: #333333;
}

.meal-calories-badge {
    display: flex;
    align-items: baseline;
    gap: 4rpx;
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    padding: 12rpx 20rpx;
    border-radius: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(251, 191, 36, 0.2);
}

.calories-value {
    font-size: 32rpx;
    font-weight: 700;
    color: #92400e;
}

.calories-unit {
    font-size: 24rpx;
    color: #92400e;
    font-weight: 500;
}

.nutrition-info {
    display: flex;
    gap: 12rpx;
    flex-wrap: wrap;
}

.nutrition-tag {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 12rpx 20rpx;
    border-radius: 16rpx;
    min-width: 120rpx;
}

.nutrition-tag.protein {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.nutrition-tag.carb {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.nutrition-tag.fat {
    background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%);
}

.nutrition-label {
    font-size: 22rpx;
    color: #666666;
    margin-bottom: 4rpx;
}

.nutrition-value {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
}

/* 食物记录样式 */
.food-records {
    padding: 0;
}

.food-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 32rpx;
    border-bottom: 1rpx solid #f5f5f5;
    transition: background-color 0.2s ease;
}

.food-item:last-child {
    border-bottom: none;
}

.food-item:active {
    background-color: #fafafa;
}

.food-info {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 20rpx;
}

.food-image-wrapper {
    width: 100rpx;
    height: 100rpx;
    border-radius: 16rpx;
    overflow: hidden;
    background-color: #f5f5f5;
    flex-shrink: 0;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.food-image {
    width: 100%;
    height: 100%;
}

.food-details {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 8rpx;
}

.food-name {
    font-size: 30rpx;
    font-weight: 600;
    color: #333333;
    line-height: 1.4;
}

.food-meta {
    display: flex;
    align-items: center;
    gap: 8rpx;
    flex-wrap: wrap;
}

.food-unit {
    font-size: 26rpx;
    color: #666666;
}

.food-separator {
    font-size: 24rpx;
    color: #cccccc;
}

.food-calories {
    font-size: 26rpx;
    color: #3b82f6;
    font-weight: 600;
}

.food-time {
    font-size: 24rpx;
    color: #999999;
}

.food-actions {
    padding: 12rpx;
    border-radius: 12rpx;
    background-color: #fff5f5;
    transition: all 0.2s ease;
}

.food-actions:active {
    background-color: #ffe5e5;
    transform: scale(0.95);
}

/* 空状态样式 */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 120rpx 40rpx;
    background-color: #fff;
    border-radius: 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    margin-top: 40rpx;
}

.empty-icon-wrapper {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 32rpx;
    box-shadow: 0 4rpx 12rpx rgba(251, 191, 36, 0.2);
}

.empty-icon {
    font-size: 60rpx;
}

.empty-text {
    font-size: 32rpx;
    color: #666666;
    font-weight: 500;
    margin-bottom: 12rpx;
}

.empty-hint {
    font-size: 26rpx;
    color: #999999;
}

.bottom-spacer {
    height: 40rpx;
}

/* 浮动添加按钮样式 */
.floating-add-btn {
    position: fixed;
    bottom: 40rpx;
    right: 40rpx;
    width: 120rpx;
    height: 120rpx;
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 24rpx rgba(59, 130, 246, 0.4);
    z-index: 999;
    transition: all 0.3s ease;
}

/* 按钮点击效果 */
.floating-add-btn:active {
    transform: scale(0.92);
    box-shadow: 0 4rpx 12rpx rgba(59, 130, 246, 0.3);
}

/* 按钮文本样式 */
.btn-text {
    color: #fff;
    font-size: 22rpx;
    margin-top: 8rpx;
    font-weight: 500;
}
</style>