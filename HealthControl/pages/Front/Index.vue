<template>
    <view class="page-container">
        <!-- 顶部导航栏 -->
        <uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar title="健康管理" />

        <!-- 页面内容 -->
        <view class="content-wrapper">
            <!-- 健康指标卡片网格 -->
            <view class="health-cards-section">
                <view class="cards-grid">
                    <!-- 固定模块：健康记录卡片 -->
                    <view class="health-card" @click="ToHealthRecordList()">
                        <view class="card-header">
                            <text class="card-title">健康记录</text>
                            <view class="card-add-btn" @click.stop="ToHealthRecordList()">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle">记录健康数据</text>
                        <view class="card-content">
                            <text class="card-value">{{ todayRecordList.length > 0 ? todayRecordList.length : '--' }}</text>
                            <text class="card-unit">项记录</text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon health-record">📋</view>
                        </view>
                    </view>

                    <!-- 固定模块：运动记录卡片 -->
                    <view class="health-card" @click="ToSportRecord()">
                        <view class="card-header">
                            <text class="card-title">运动记录</text>
                        </view>
                        <text class="card-subtitle">日历管理有动力</text>
                        <view class="card-icon-wrapper">
                            <view class="card-icon sport">⚽</view>
                        </view>
                    </view>

                    <!-- 固定模块：饮食记录卡片 -->
                    <view class="health-card" @click="ToDietRecordList()">
                        <view class="card-header">
                            <text class="card-title">饮食记录</text>
                            <view class="card-add-btn" @click.stop="ToDietRecordList()">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle">记录每日饮食</text>
                        <view class="card-content">
                            <text class="card-value">{{ todayDietRecordCount > 0 ? todayDietRecordCount : '--' }}</text>
                            <text class="card-unit">项记录</text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon diet">🍽️</view>
                        </view>
                    </view>

                    <!-- 固定模块：身高卡片 -->
                    <view class="health-card" @click="goToFixedIndicatorRecord('身高')">
                        <view class="card-header">
                            <text class="card-title">身高</text>
                            <view class="card-add-btn" @click.stop="goToFixedIndicatorRecord('身高')">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle">身体高度</text>
                        <view class="card-content">
                            <text class="card-value">{{ getFixedIndicatorValue('身高') }}</text>
                            <text class="card-unit">cm</text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon">📏</view>
                        </view>
                    </view>

                    <!-- 固定模块：体重卡片 -->
                    <view class="health-card" @click="goToFixedIndicatorRecord('体重')">
                        <view class="card-header">
                            <text class="card-title">体重</text>
                            <view class="card-add-btn" @click.stop="goToFixedIndicatorRecord('体重')">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle">身体重量</text>
                        <view class="card-content">
                            <text class="card-value">{{ getFixedIndicatorValue('体重') }}</text>
                            <text class="card-unit">kg</text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon">⚖️</view>
                        </view>
                    </view>

                    <!-- 固定模块：BMI指数卡片 -->
                    <view class="health-card" @click="goToFixedIndicatorRecord('BMI')">
                        <view class="card-header">
                            <text class="card-title">BMI指数</text>
                            <view class="card-add-btn" @click.stop="goToFixedIndicatorRecord('BMI')">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle">身体质量指数</text>
                        <view class="card-content">
                            <text class="card-value">{{ getFixedIndicatorValue('BMI') }}</text>
                            <text class="card-unit"></text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon">📊</view>
                        </view>
                    </view>

                    <!-- 动态模块：根据用户添加的指标生成卡片（排除身高、体重、BMI） -->
                    <view 
                        v-for="indicator in userIndicators" 
                        :key="indicator.Id" 
                        class="health-card"
                        @click="goToAddIndicatorRecord(indicator)">
                        <view class="card-header">
                            <text class="card-title">{{ indicator.Name }}</text>
                            <view class="card-add-btn" @click.stop="goToAddIndicatorRecord(indicator)">
                                <uni-icons type="plus" size="18" color="#3b82f6"></uni-icons>
                            </view>
                        </view>
                        <text class="card-subtitle" v-if="indicator.Content">{{ indicator.Content.length > 12 ? indicator.Content.substring(0, 12) + '...' : indicator.Content }}</text>
                        <view class="card-content">
                            <text class="card-value">{{ getIndicatorTodayValue(indicator.Id) }}</text>
                            <text class="card-unit">{{ getHealthIndicatorUnit(indicator.Name) }}</text>
                        </view>
                        <view class="card-icon-wrapper">
                            <view class="card-icon" :class="getIndicatorIconClass(indicator.Name)">
                                <image v-if="indicator.Cover" :src="indicator.Cover" class="icon-image" mode="aspectFit"></image>
                                <text v-else>{{ getIndicatorIcon(indicator.Name) }}</text>
                            </view>
                        </view>
                    </view>

                    <!-- 指标管理卡片 -->
                    <view class="health-card setting-card" @click="ToHealthIndicatorList()">
                        <view class="card-icon-wrapper setting-icon">
                            <view class="card-icon setting">⚙️</view>
                        </view>
                        <text class="card-title setting-title">指标管理</text>
                    </view>
                </view>
            </view>

            <!-- 快捷功能区域 -->
            <view class="quick-functions">
                <view class="function-item" @click="ToHealthView()">
                    <view class="function-icon health-view">📉</view>
                    <text class="function-label">健康视图</text>
                </view>
                <!-- <view class="function-item" @click="ToAiAnalyse()">
                    <view class="function-icon ai-analyse">🧠</view>
                    <text class="function-label">AI分析</text>
                </view> -->
                <view class="function-item" @click="ToHealthArticleList()">
                    <view class="function-icon article">📚</view>
                    <text class="function-label">健康知识</text>
                </view>
                <view class="function-item" @click="ToRecipeList()">
                    <view class="function-icon recipe">🍲</view>
                    <text class="function-label">健康食谱</text>
                </view>
            </view>

            <!-- 最新健康资讯 -->
            <!-- <view class="health-news">
                <view class="section-title">
                    <text class="title-text">健康资讯</text>
                    <text class="more-text" @click="ToHealthArticleList()">查看更多 </text>
                </view>
                <view class="news-list">
                    显示真实的健康资讯数据
                    <view class="news-item" v-for="article in healthArticleList" :key="article.Id"
                        @click="ToHealthArticleDetail(article.Id)">
                        <view class="news-content">
                            <text class="news-title">{{ article.Title }}</text>
                            <text class="news-desc">{{ getArticleDesc(article.Content) }}</text>
                            <view class="news-meta">
                                <text class="news-time">{{ formatTime(article.CreationTime) }}</text>
                                <text class="news-category">{{ article.HealthArticleTypeDto.Name }}</text>
                                <text class="news-views">{{ article.ViewCount }}阅读</text>
                            </view>
                        </view>
                        <view class="news-image">
                            <image v-if="article.Cover" :src="article.Cover" class="cover-image" mode="aspectFill" />
                            <text v-else class="placeholder-icon">📖</text>
                        </view>
                    </view>

                    没有数据时显示占位内容
                    <view v-if="healthArticleList.length === 0" class="no-data">
                        <text class="no-data-text">暂无健康资讯</text>
                    </view>
                </view>
            </view> -->
        </view>

        <!-- 底部导航栏 -->
        <footer-bar />
    </view>
</template>

<script setup>
import { useCommonStore } from "@/store";
import { Post } from "@/utils/http";
import { onHide, onLoad, onShow, onUnload } from "@dcloudio/uni-app";
import { computed, ref } from 'vue';


// 获取store
const commonStore = useCommonStore();
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

const todayRecordList = ref([]);
const TodayRecordListApi = async () => {
    let {
        Data
    } = await Post('/HealthIndicatorRecord/TodayRecordList', {
        RecordUserId: UserId.value
    });
    todayRecordList.value = Data;
};

// 今日饮食记录数量
const todayDietRecordCount = ref(0);
const GetTodayDietRecordCountApi = async () => {
    try {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const startTime = `${year}-${month}-${day} 00:00:00`;
        const endTime = `${year}-${month}-${day} 23:59:59`;
        
        const { Data } = await Post('/DietRecord/DietRecordByDay', {
            RecordUserId: UserId.value,
            RecordTimeRange: [startTime, endTime]
        });
        
        // 计算所有时段的记录总数
        let count = 0;
        if (Data && Array.isArray(Data)) {
            Data.forEach(mealGroup => {
                if (mealGroup.DietRecords && Array.isArray(mealGroup.DietRecords)) {
                    count += mealGroup.DietRecords.length;
                }
            });
        }
        todayDietRecordCount.value = count;
    } catch (error) {
        console.error('获取今日饮食记录数量失败:', error);
        todayDietRecordCount.value = 0;
    }
};

// 用户已添加的健康指标列表
const userIndicators = ref([]);

// 获取用户已添加的健康指标
const GetUserHealthIndicatorsApi = async () => {
    try {
        let {
            Data: {
                Items
            }
        } = await Post('/HealthIndicatorType/UserHealthIndicatorList', {
            BelongUserId: UserId.value
        });
        
        // 将所有分类下的指标合并到一个数组中
        const allIndicators = [];
        if (Items && Items.length > 0) {
            Items.forEach(category => {
                if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
                    category.HealthIndicatorDtoList.forEach(indicator => {
                        allIndicators.push({
                            ...indicator,
                            HealthIndicatorTypeName: category.Name
                        });
                    });
                }
            });
        }
        
        // 过滤指标：排除身高、体重、BMI（这些是固定显示的）
        userIndicators.value = allIndicators.filter(indicator => {
            const name = indicator.Name || '';
            // 排除固定显示的指标
            if (name.includes('身高') || name.includes('体重') || name.includes('BMI')) {
                return false;
            }
            return true;
        });
    } catch (error) {
        console.error('获取用户健康指标失败:', error);
        userIndicators.value = [];
    }
};



// 健康资讯数据状态
const healthArticleList = ref([]);

// 获取指标今日记录值
const getIndicatorTodayValue = (indicatorId) => {
    const record = todayRecordList.value.find(r => r.HealthIndicatorDto.Id === indicatorId);
    if (record) {
        return formatRecordValue(record.RecordValue);
    }
    return '--';
};

// 获取固定指标的今日记录值（身高、体重、BMI）
const getFixedIndicatorValue = (indicatorName) => {
    // 如果是BMI，需要检查身高和体重数据
    if (indicatorName.includes('BMI')) {
        const calculatedBMI = calculateBMI();
        if (calculatedBMI !== null) {
            return formatRecordValue(calculatedBMI);
        }
        // 如果身高或体重为空，则不显示数据
        return '--';
    }
    
    // 查找对应的记录
    const record = todayRecordList.value.find(r => 
        r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes(indicatorName)
    );
    
    if (record && record.RecordValue) {
        return formatRecordValue(record.RecordValue);
    }
    
    return '--';
};

// 计算BMI值：BMI = 体重(kg) / 身高(m)²
const calculateBMI = () => {
    // 查找身高和体重的今日记录
    const heightRecord = todayRecordList.value.find(r => 
        r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes('身高')
    );
    const weightRecord = todayRecordList.value.find(r => 
        r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes('体重')
    );
    
    if (!heightRecord || !weightRecord || !heightRecord.RecordValue || !weightRecord.RecordValue) {
        return null;
    }
    
    const height = parseFloat(heightRecord.RecordValue); // 单位：cm
    const weight = parseFloat(weightRecord.RecordValue); // 单位：kg
    
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        return null;
    }
    
    // 将身高从cm转换为m，然后计算BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    // 保留2位小数
    return Math.round(bmi * 100) / 100;
};

// 跳转到添加指标记录
const goToAddIndicatorRecord = (indicator) => {
    // 将单个指标转换为数组格式，传递给批量录入页面
    const indicatorData = [{
        Id: indicator.Id,
        Name: indicator.Name,
        HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
        HealthIndicatorTypeName: indicator.HealthIndicatorTypeName || '',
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

// 跳转到固定指标记录（身高、体重、BMI）
const goToFixedIndicatorRecord = async (indicatorName) => {
    try {
        // 获取用户的所有指标，查找对应的指标
        let {
            Data: {
                Items
            }
        } = await Post('/HealthIndicatorType/UserHealthIndicatorList', {
            BelongUserId: UserId.value
        });
        
        // 在所有分类中查找匹配的指标
        let targetIndicator = null;
        if (Items && Items.length > 0) {
            for (const category of Items) {
                if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
                    const found = category.HealthIndicatorDtoList.find(indicator => 
                        indicator.Name && indicator.Name.includes(indicatorName)
                    );
                    if (found) {
                        targetIndicator = {
                            ...found,
                            HealthIndicatorTypeName: category.Name
                        };
                        break;
                    }
                }
            }
        }
        
        // 如果找到了指标，跳转到录入页面
        if (targetIndicator) {
            const indicatorData = [{
                Id: targetIndicator.Id,
                Name: targetIndicator.Name,
                HealthIndicatorTypeId: targetIndicator.HealthIndicatorTypeId,
                HealthIndicatorTypeName: targetIndicator.HealthIndicatorTypeName || '',
                Threshold: targetIndicator.Threshold,
                Content: targetIndicator.Content,
                Cover: targetIndicator.Cover
            }];
            
            uni.setStorageSync('selectedIndicators', JSON.stringify(indicatorData));
            uni.navigateTo({
                url: '/pages/Front/BatchRecordForm'
            });
        } else {
            // 如果没有找到指标，提示用户先添加该指标
            uni.showToast({
                title: `请先在指标管理中添加${indicatorName}指标`,
                icon: 'none',
                duration: 2000
            });
        }
    } catch (error) {
        console.error('获取指标失败:', error);
        uni.showToast({
            title: '获取指标失败',
            icon: 'error'
        });
    }
};

// 跳转到健康指标列表页面
const ToHealthIndicatorList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthIndicatorList'
    });
};

// 获取指标图标
const getIndicatorIcon = (indicatorName) => {
    const iconMap = {
        '体重': '⚖️',
        '血糖': '🩸',
        '血压': '💓',
        '心率': '❤️',
        '体温': '🌡️',
        '步数': '👟',
        '睡眠': '😴',
        '水分': '💧',
        '运动': '⚽'
    };
    
    for (const [key, icon] of Object.entries(iconMap)) {
        if (indicatorName && indicatorName.includes(key)) {
            return icon;
        }
    }
    return '📊'; // 默认图标
};

// 获取指标图标样式类
const getIndicatorIconClass = (indicatorName) => {
    const classMap = {
        '体重': 'weight',
        '血糖': 'blood-sugar',
        '血压': 'blood-pressure',
        '心率': 'heart-rate',
        '体温': 'temperature',
        '步数': 'steps',
        '睡眠': 'sleep',
        '水分': 'water',
        '运动': 'sport'
    };
    
    for (const [key, className] of Object.entries(classMap)) {
        if (indicatorName && indicatorName.includes(key)) {
            return className;
        }
    }
    return 'default-indicator';
};


const ToDietRecordList = () => {
    uni.navigateTo({
        url: '/pages/Front/DietRecordList'
    });
};
const ToSportRecord = () => {
    uni.navigateTo({
        url: '/pages/Front/SportRecordList'
    });
};

const ToHealthRecordList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthIndicatorRecordList'
    });
};

const ToHealthArticleList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthArticleList'
    });
};

// 跳转到健康文章详情
const ToHealthArticleDetail = (articleId) => {
    uni.navigateTo({
        url: `/pages/Front/HealthArticleDetail?HealthArticleId=${articleId}`
    });
};

const ToRecipeList = () => {
    uni.navigateTo({
        url: '/pages/Front/RecipeList'
    });
};
const ToHealthNoticeList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthNoticeList'
    });
};

// 跳转到健康视图
const ToHealthView = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthView'
    });
};

const ToAiAnalyse = () => {
    uni.navigateTo({
        url: '/pages/Front/AiAnalyse'
    });
};

// 提取文章描述（去除HTML标签，截取前50个字符）
const getArticleDesc = (content) => {
    if (!content) return '暂无描述';
    // 去除HTML标签
    const plainText = content.replace(/<[^>]*>/g, '');
    // 截取前50个字符
    return plainText.length > 50 ? plainText.substring(0, 50) + '...' : plainText;
};

// 格式化时间显示
const formatTime = (timeStr) => {
    if (!timeStr) return '';

    const now = new Date();
    const articleTime = new Date(timeStr);
    const diff = now - articleTime;

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
        return minutes <= 0 ? '刚刚' : `${minutes}分钟前`;
    } else if (hours < 24) {
        return `${hours}小时前`;
    } else if (days < 7) {
        return `${days}天前`;
    } else {
        // 超过7天显示具体日期
        return articleTime.toLocaleDateString('zh-CN', {
            month: '2-digit',
            day: '2-digit'
        });
    }
};

// 格式化健康记录数值显示
const formatRecordValue = (value) => {
    if (value === null || value === undefined) return '--';
    // 如果是整数，直接显示；如果是小数，保留1位小数
    return Number(value) % 1 === 0 ? value.toString() : Number(value).toFixed(1);
};

// 根据健康指标名称获取单位
const getHealthIndicatorUnit = (name) => {
    const unitMap = {
        '体温': '℃',
        '体重': 'kg',
        '身高': 'cm',
        '心率': '次/分',
        '血压': 'mmHg',
        '空腹血糖': 'mmol/L',
        '餐后2小时血糖': 'mmol/L',
        '血糖': 'mmol/L',
        '胆固醇': 'mmol/L',
        '血红蛋白': 'g/L',
        '白细胞': '×10⁹/L',
        '血小板': '×10⁹/L'
    };

    // 模糊匹配，包含关键字即可
    for (const [key, unit] of Object.entries(unitMap)) {
        if (name && name.includes(key)) {
            return unit;
        }
    }

    return ''; // 默认无单位
};
// 获取健康知识列表
const GetHealthArticleListApi = async () => {
    try {
        const response = await Post('/HealthArticle/List', {
            Page: 1,
            Limit: 6, // 首页只显示2条最新资讯
            AuditStatus: 2,
            SortItem: {
                FieldName: "ViewCount",
                IsAsc: false
            }
        });
        if (response.Success && response.Data && response.Data.Items) {
            healthArticleList.value = response.Data.Items;
        }
    } catch (error) {
        console.error('获取健康知识列表失败:', error);
        uni.showToast({
            title: '获取数据失败',
            icon: 'error'
        });
    }
};
onLoad(() => {

});

onShow(() => {
    if (commonStore.CheckIsLogin()) {
        setTimeout(() => {
            GetHealthArticleListApi();
            TodayRecordListApi();
            GetUserHealthIndicatorsApi();
            GetTodayDietRecordCountApi();
        }, 300);
    }
});

onHide(() => {

});

onUnload(() => {

});
</script>

<style scoped lang="scss">
/* 页面容器 */
.page-container {
    min-height: 100vh;
    background: linear-gradient(180deg, #fef2f2 0%, #ffffff 100%);
}

/* 内容包装器 */
.content-wrapper {
    padding: 20rpx;
    padding-bottom: 140rpx;
}

/* 健康卡片区域 */
.health-cards-section {
    margin-top: 20rpx;
}

.cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;
    width: 100%;
}

/* 健康卡片基础样式 */
.health-card {
    background-color: #ffffff;
    border-radius: 24rpx;
    padding: 28rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    position: relative;
    min-height: 200rpx;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
    border: 1rpx solid #f0f0f0;
}

.health-card:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.12);
}

/* 卡片头部 */
.card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 8rpx;
}

.card-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    line-height: 1.4;
}

/* 添加按钮 */
.card-add-btn {
    width: 40rpx;
    height: 40rpx;
    border-radius: 50%;
    background-color: #f0f9ff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

/* 标签 */
.card-tag {
    background: linear-gradient(135deg, #86efac 0%, #4ade80 100%);
    border-radius: 20rpx;
    padding: 4rpx 12rpx;
    box-shadow: 0 2rpx 4rpx rgba(34, 197, 94, 0.2);
}

.tag-text {
    font-size: 20rpx;
    color: #ffffff;
    font-weight: 500;
}

/* 副标题 */
.card-subtitle {
    font-size: 24rpx;
    color: #666666;
    margin-bottom: 16rpx;
    line-height: 1.4;
}

/* 卡片内容 */
.card-content {
    display: flex;
    align-items: baseline;
    gap: 8rpx;
    margin-bottom: 16rpx;
}

.card-value {
    font-size: 40rpx;
    font-weight: bold;
    color: #333333;
}

.card-unit {
    font-size: 24rpx;
    color: #999999;
}

.card-status {
    font-size: 28rpx;
    color: #999999;
}

/* 进度条 */
.card-progress {
    margin-bottom: 16rpx;
}

.progress-bar {
    width: 100%;
    height: 8rpx;
    background-color: #f0f0f0;
    border-radius: 4rpx;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #60a5fa 0%, #3b82f6 100%);
    border-radius: 4rpx;
    transition: width 0.3s ease;
}

/* 功能按钮 */
.card-feature-btn {
    background: linear-gradient(135deg, #fca5a5 0%, #ef4444 100%);
    border-radius: 20rpx;
    padding: 6rpx 12rpx;
    margin-bottom: 16rpx;
    align-self: flex-start;
    box-shadow: 0 2rpx 4rpx rgba(239, 68, 68, 0.2);
}

.feature-btn-text {
    font-size: 20rpx;
    color: #ffffff;
    font-weight: 500;
}

/* 图标容器 */
.card-icon-wrapper {
    position: absolute;
    bottom: 24rpx;
    right: 24rpx;
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.card-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
}

/* 不同卡片的图标背景色 */
.card-icon.health-record {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.card-icon.diet-calories {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.card-icon.sport {
    background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
}

.card-icon.diet {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.card-icon.steps {
    background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%);
}

.card-icon.weight {
    background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
}

.card-icon.blood-sugar {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.card-icon.blood-pressure {
    background: linear-gradient(135deg, #fecaca 0%, #fca5a5 100%);
}

.card-icon.heart-rate {
    background: linear-gradient(135deg, #fda4af 0%, #fb7185 100%);
}

.card-icon.temperature {
    background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%);
}

.card-icon.sleep {
    background: linear-gradient(135deg, #c7d2fe 0%, #a5b4fc 100%);
}

.card-icon.water {
    background: linear-gradient(135deg, #bae6fd 0%, #7dd3fc 100%);
}

.card-icon.default-indicator {
    background: linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%);
}

.icon-image {
    width: 40rpx;
    height: 40rpx;
    border-radius: 8rpx;
}

/* 设置卡片特殊样式 */
.setting-card {
    grid-column: span 2;
    border: 2rpx solid #10b981;
    background-color: #ffffff;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    min-height: 200rpx;
    gap: 20rpx;
}

.setting-icon {
    position: static;
    margin-bottom: 0;
}

.setting-title {
    font-size: 32rpx;
    color: #10b981;
    font-weight: 600;
}

.card-icon.setting {
    background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
    width: 80rpx;
    height: 80rpx;
    font-size: 40rpx;
}

/* 快捷功能区域 */
.quick-functions {
    margin-top: 32rpx;
    display: flex;
    justify-content: space-around;
    background-color: #ffffff;
    border-radius: 24rpx;
    padding: 32rpx 20rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    border: 1rpx solid #f0f0f0;
}

.function-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
    flex: 1;
}

.function-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40rpx;
    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
}

.function-icon.health-view {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.function-icon.ai-analyse {
    background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
}

.function-icon.article {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.function-icon.recipe {
    background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
}

.function-label {
    font-size: 24rpx;
    color: #666666;
    text-align: center;
}

/* 健康资讯 */
.health-news {
    margin-bottom: var(--spacing-base);
}

.news-list {
    background: white;
    border-radius: var(--border-radius-base);
    overflow: hidden;
    box-shadow: var(--box-shadow-sm);
}

.news-item {
    display: flex;
    padding: var(--spacing-base);
    border-bottom: 1upx solid var(--border-color-light);
    transition: var(--transition-base);
}

.news-item:last-child {
    border-bottom: none;
}

.news-item:active {
    background-color: var(--bg-color-hover);
}

.news-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-right: var(--spacing-base);
}

.news-title {
    font-size: var(--font-size-base);
    color: var(--text-color);
    font-weight: 500;
    margin-bottom: var(--spacing-xs);
}

.news-desc {
    font-size: var(--font-size-sm);
    color: var(--text-color-light);
    margin-bottom: var(--spacing-xs);
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

/* 文章元信息容器 */
.news-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
}

.news-time {
    font-size: var(--font-size-xs);
    color: var(--text-color-lighter);
}

.news-category {
    font-size: var(--font-size-xs);
    color: var(--primary-color);
    background: var(--primary-color-light);
    padding: 2upx 8upx;
    border-radius: 8upx;
}

.news-views {
    font-size: var(--font-size-xs);
    color: var(--text-color-lighter);
}

.news-image {
    width: 120upx;
    height: 80upx;
    border-radius: var(--border-radius-sm);
    background: var(--bg-color-light);
    display: flex;
    align-items: center;
    justify-content: center;
}

.placeholder-icon {
    font-size: 40upx;
}

/* 封面图片样式 */
.cover-image {
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-sm);
}

/* 无数据状态样式 */
.no-data {
    padding: var(--spacing-xl);
    text-align: center;
}

.no-data-text {
    font-size: var(--font-size-sm);
    color: var(--text-color-lighter);
}
</style>