<template>
    <div class="dashboard-container">
        <!-- 页面标题 -->
        <div class="page-header">
            <h1 class="page-title">健康管理数据分析</h1>
            <p class="page-subtitle">全面了解系统运营状况和用户健康数据</p>
        </div>

        <!-- 概览数据卡片 -->
        <div class="overview-section" v-if="DataAnalysis.OverviewData">
            <h2 class="section-title">系统概览</h2>
            <div class="overview-cards">
                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><UserFilled /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalUsers }}</div>
                        <div class="card-label">总用户数</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Reading /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalHealthArticles }}</div>
                        <div class="card-label">健康文章</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Food /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalRecipes }}</div>
                        <div class="card-label">健康食谱</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Basketball /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalSports }}</div>
                        <div class="card-label">运动项目</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><FirstAidKit /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalHealthIndicators }}</div>
                        <div class="card-label">健康指标</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Document /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalHealthRecords }}</div>
                        <div class="card-label">健康记录</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Food /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalDietRecords }}</div>
                        <div class="card-label">饮食记录</div>
                    </div>
                </div>

                <div class="overview-card">
                    <div class="card-icon">
                        <el-icon><Trophy /></el-icon>
                    </div>
                    <div class="card-content">
                        <div class="card-value">{{ DataAnalysis.OverviewData.TotalSportRecords }}</div>
                        <div class="card-label">运动记录</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 用户分析 -->
        <div class="user-analysis-section">
            <h2 class="section-title">用户分析</h2>
            <div class="charts-row">
                <!-- 用户性别分布饼图 -->
                <div class="chart-container user-gender-chart">
                    <div class="chart-header">
                        <h3 class="chart-title gender-title">用户性别分布</h3>
                        <p class="chart-desc">了解用户性别构成，优化产品设计</p>
                    </div>
                    <div class="chart-content">
                        <div ref="userGenderChart" class="chart-canvas"></div>
                    </div>
                </div>

                <!-- 用户年龄分布柱状图 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">用户年龄分布</h3>
                        <p class="chart-desc">分析不同年龄段用户占比</p>
                    </div>
                    <div class="chart-content">
                        <div ref="userAgeChart" class="chart-canvas"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 健康数据分析 -->
        <div class="health-analysis-section">
            <h2 class="section-title">健康数据分析</h2>

            <div class="charts-row">
                <!-- 异常指标堆叠柱状图 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">异常指标统计</h3>
                        <p class="chart-desc">各项健康指标的正常与异常记录对比</p>
                    </div>
                    <div class="chart-content">
                        <div ref="abnormalIndicatorChart" class="chart-canvas"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 饮食运动分析 -->
        <div class="diet-sport-section">
            <h2 class="section-title">饮食运动分析</h2>
            <div class="charts-row">
                <!-- 运动记录柱状图 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">运动项目统计</h3>
                        <p class="chart-desc">各项运动的参与记录次数</p>
                    </div>
                    <div class="chart-content">
                        <div ref="sportRecordChart" class="chart-canvas"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 内容互动分析 -->
        <div class="engagement-section">
            <h2 class="section-title">内容互动分析</h2>
            <div class="charts-row">
                <!-- 文章浏览量排行榜 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">热门文章排行</h3>
                        <p class="chart-desc">最受欢迎的健康知识文章TOP10</p>
                    </div>
                    <div class="chart-content">
                        <div ref="articleViewChart" class="chart-canvas"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 食物类型分布 -->
        <div class="food-section">
            <h2 class="section-title">食物数据分析</h2>
            <div class="charts-row">
                <!-- 食物类型分布饼图 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">食物类型分布</h3>
                        <p class="chart-desc">系统中各类食物的数量分布</p>
                    </div>
                    <div class="chart-content">
                        <div ref="foodTypeChart" class="chart-canvas"></div>
                    </div>
                </div>

                <!-- 食谱审核状态漏斗图 -->
                <div class="chart-container">
                    <div class="chart-header">
                        <h3 class="chart-title">食谱审核流程</h3>
                        <p class="chart-desc">食谱从提交到审核通过的流程统计</p>
                    </div>
                    <div class="chart-content">
                        <div ref="recipeAuditChart" class="chart-canvas"></div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>
<script setup>
import defaultAvatar from '@/assets/默认头像.png'; // 导入默认头像图片
import NoImage from '@/assets/图片失效.png';
import { Post, PostSingleUpdate } from '@/api/http';
import { ref, reactive, nextTick, computed, onBeforeMount, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useCommonStore } from "@/store";
import { ElMessage, ElMessageBox } from 'element-plus';
import { Basketball, Document, FirstAidKit, Food, Reading, Trophy, UserFilled } from '@element-plus/icons-vue';
import * as echarts from 'echarts';

const router = useRouter();
const route = useRoute();
const commonStore = useCommonStore();
const Token = computed(() => commonStore.Token);
const UserInfo = computed(() => commonStore.UserInfo);
const RoleType = computed(() => commonStore.RoleType);
const UserId = computed(() => commonStore.UserId);
const DataAnalysis = ref({});

// 图表ref引用
const userGenderChart = ref(null);
const userAgeChart = ref(null);
const abnormalIndicatorChart = ref(null);
const sportRecordChart = ref(null);
const articleViewChart = ref(null);
const foodTypeChart = ref(null);
const recipeAuditChart = ref(null);

// 获取数据分析接口
const DataAnalysisApi = async () => {
    const { Data } = await Post("/DataAnalysis/GetAllAnalysisData", {});
    DataAnalysis.value = Data;
    await nextTick();
    initAllCharts();
}

// 初始化所有图表
const initAllCharts = () => {
    if (!DataAnalysis.value) return;

    initUserGenderChart();
    initUserAgeChart();
    initAbnormalIndicatorChart();
    initSportRecordChart();
    initArticleViewChart();
    initFoodTypeChart();
    initRecipeAuditChart();
}

// 1. 用户性别分布饼图
const initUserGenderChart = () => {
    if (!userGenderChart.value || !DataAnalysis.value.UserGenderPieChart) return;

    const chart = echarts.init(userGenderChart.value);
    const data = DataAnalysis.value.UserGenderPieChart.map(item => ({
        name: item.Label,
        value: item.Value
    }));

    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            left: 'center',
            bottom: '10%'
        },
        series: [{
            name: '用户性别分布',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#fff',
                borderWidth: 2
            },
            label: {
                show: true,
                formatter: '{b}: {d}%'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: '16',
                    fontWeight: 'bold'
                }
            },
            data: data,
            color: ['#5470c6', '#91cc75', '#fac858', '#ee6666']
        }]
    };

    chart.setOption(option);

    // 响应式处理
    window.addEventListener('resize', () => chart.resize());
}

// 2. 用户年龄分布柱状图
const initUserAgeChart = () => {
    if (!userAgeChart.value || !DataAnalysis.value.UserAgeBarChart) return;

    const chart = echarts.init(userAgeChart.value);
    const data = DataAnalysis.value.UserAgeBarChart;

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: data.map(item => item.Label),
            axisTick: {
                alignWithLabel: true
            }
        },
        yAxis: {
            type: 'value'
        },
        series: [{
            name: '用户数量',
            type: 'bar',
            barWidth: '60%',
            itemStyle: {
                borderRadius: [4, 4, 0, 0],
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#83bff6' },
                    { offset: 0.5, color: '#188df0' },
                    { offset: 1, color: '#188df0' }
                ])
            },
            data: data.map(item => item.Value)
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// 3. 异常指标堆叠柱状图
const initAbnormalIndicatorChart = () => {
    if (!abnormalIndicatorChart.value || !DataAnalysis.value.AbnormalIndicatorStackedChart) return;

    const chart = echarts.init(abnormalIndicatorChart.value);
    const rawData = DataAnalysis.value.AbnormalIndicatorStackedChart;

    // 获取所有指标名称
    const indicators = [...new Set(rawData.map(item => item.Label))];

    // 分别获取正常和异常数据
    const normalData = indicators.map(indicator => {
        const item = rawData.find(d => d.Label === indicator && d.Stack === '正常');
        return item ? item.Value : 0;
    });

    const abnormalData = indicators.map(indicator => {
        const item = rawData.find(d => d.Label === indicator && d.Stack === '异常');
        return item ? item.Value : 0;
    });

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            data: ['正常', '异常']
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: indicators
        },
        series: [
            {
                name: '正常',
                type: 'bar',
                stack: 'total',
                itemStyle: {
                    color: '#91cc75'
                },
                data: normalData
            },
            {
                name: '异常',
                type: 'bar',
                stack: 'total',
                itemStyle: {
                    color: '#ee6666'
                },
                data: abnormalData
            }
        ]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// 4. 运动记录柱状图
const initSportRecordChart = () => {
    if (!sportRecordChart.value || !DataAnalysis.value.SportRecordBarChart) return;

    const chart = echarts.init(sportRecordChart.value);
    const data = DataAnalysis.value.SportRecordBarChart;

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: data.map(item => item.Label)
        },
        series: [{
            name: '运动次数',
            type: 'bar',
            itemStyle: {
                borderRadius: [0, 4, 4, 0],
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    { offset: 0, color: '#73c0de' },
                    { offset: 1, color: '#3ba272' }
                ])
            },
            data: data.map(item => item.Value)
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// 5. 文章浏览量排行榜
const initArticleViewChart = () => {
    if (!articleViewChart.value || !DataAnalysis.value.ArticleViewRankingChart) return;

    const chart = echarts.init(articleViewChart.value);
    const data = DataAnalysis.value.ArticleViewRankingChart.slice(0, 10); // 只显示前10

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value'
        },
        yAxis: {
            type: 'category',
            data: data.map(item => item.Label.length > 15 ? item.Label.substring(0, 15) + '...' : item.Label),
            inverse: true
        },
        series: [{
            name: '浏览量',
            type: 'bar',
            itemStyle: {
                borderRadius: [0, 4, 4, 0],
                color: function (params) {
                    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: data.map(item => item.Value)
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// 6. 食物类型分布饼图
const initFoodTypeChart = () => {
    if (!foodTypeChart.value || !DataAnalysis.value.FoodTypeDistributionChart) return;

    const chart = echarts.init(foodTypeChart.value);
    const data = DataAnalysis.value.FoodTypeDistributionChart.map(item => ({
        name: item.Label,
        value: item.Value
    }));

    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            left: 'center',
            bottom: '10%'
        },
        series: [{
            name: '食物类型分布',
            type: 'pie',
            radius: '65%',
            center: ['50%', '45%'],
            itemStyle: {
                borderRadius: 6,
                borderColor: '#fff',
                borderWidth: 2
            },
            label: {
                show: true,
                formatter: '{b}: {d}%'
            },
            data: data
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// 7. 食谱审核状态漏斗图
const initRecipeAuditChart = () => {
    if (!recipeAuditChart.value || !DataAnalysis.value.RecipeAuditFunnelChart) return;

    const chart = echarts.init(recipeAuditChart.value);
    const data = DataAnalysis.value.RecipeAuditFunnelChart.map(item => ({
        name: item.Label,
        value: item.Value
    }));

    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c}'
        },
        series: [{
            name: '食谱审核流程',
            type: 'funnel',
            left: '10%',
            top: 60,
            bottom: 60,
            width: '80%',
            min: 0,
            max: Math.max(...data.map(d => d.value)),
            minSize: '0%',
            maxSize: '100%',
            sort: 'descending',
            gap: 2,
            label: {
                show: true,
                position: 'inside'
            },
            itemStyle: {
                borderColor: '#fff',
                borderWidth: 1
            },
            emphasis: {
                label: {
                    fontSize: 20
                }
            },
            data: data
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

onBeforeMount(async () => {
    await DataAnalysisApi();
})

onMounted(() => {
    // 确保DOM已渲染完成再初始化图表
    setTimeout(() => {
        if (DataAnalysis.value && Object.keys(DataAnalysis.value).length > 0) {
            initAllCharts();
        }
    }, 100);
})

</script>
<style scoped lang="scss">
// 主容器样式 - Arco Design Pro 风格
.dashboard-container {
    padding: 24px;
    background: var(--health-bg-light, #F7F8FA);
    min-height: 100vh;
    width: 100%;
}

// 页面头部样式 - Arco Design Pro 风格
.page-header {
    text-align: left;
    margin-bottom: 24px;

    .page-title {
        font-size: 24px;
        font-weight: 600;
        color: var(--health-text-primary, #1D2129);
        margin-bottom: 8px;
    }

    .page-subtitle {
        font-size: 14px;
        color: var(--health-text-secondary, #86909C);
        margin: 0;
    }
}

// 区域标题样式 - Arco Design Pro 风格
.section-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--health-text-primary, #1D2129);
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--health-border-light, #F2F3F5);
}

// 概览卡片区域
.overview-section {
    margin-bottom: 40px;

    .overview-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        width: 100%;
    }

    .overview-card {
        background: var(--health-bg-card, #FFFFFF);
        padding: 20px;
        border-radius: var(--health-radius-md, 8px);
        box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        align-items: center;
        border: 1px solid var(--health-border-light, #F2F3F5);
        position: relative;

        &:hover {
            transform: translateY(-2px);
            box-shadow: var(--health-shadow-base, 0 2px 8px rgba(0, 0, 0, 0.08));
            border-color: var(--health-border, #E5E6EB);
        }

        // 统一使用专业的蓝色主题
        &:nth-child(1),
        &:nth-child(2),
        &:nth-child(3),
        &:nth-child(4),
        &:nth-child(5),
        &:nth-child(6),
        &:nth-child(7),
        &:nth-child(8) {
            .card-icon {
                color: var(--health-primary);
                background: rgba(59, 130, 246, 0.08);
            }
        }

        .card-icon {
            font-size: 32px;
            margin-right: 20px;
            width: 56px;
            height: 56px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--health-primary);
            background: rgba(59, 130, 246, 0.08);
            border-radius: 8px;
            align-items: center;
            justify-content: center;
            border-radius: 16px;
            position: relative;

            // 图标发光效果
            &::before {
                content: '';
                position: absolute;
                inset: 0;
                border-radius: 16px;
                padding: 2px;
                background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent);
                mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                mask-composite: xor;
            }
        }

        // 图标背景色
        &:nth-child(1) .card-icon {
            background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 197, 253, 0.1));
            color: #3b82f6;
        }

        &:nth-child(2) .card-icon {
            background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(96, 165, 250, 0.1));
            color: #3b82f6;
        }

        &:nth-child(3) .card-icon {
            background: linear-gradient(135deg, rgba(251, 146, 60, 0.1), rgba(253, 186, 116, 0.1));
            color: #fb923c;
        }

        &:nth-child(4) .card-icon {
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(248, 113, 113, 0.1));
            color: #ef4444;
        }

        &:nth-child(5) .card-icon {
            background: linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(196, 181, 253, 0.1));
            color: #a855f7;
        }

        &:nth-child(6) .card-icon {
            background: linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(34, 211, 238, 0.1));
            color: #06b6d4;
        }

        &:nth-child(7) .card-icon {
            background: linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(244, 114, 182, 0.1));
            color: #ec4899;
        }

        &:nth-child(8) .card-icon {
            background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(129, 140, 248, 0.1));
            color: #6366f1;
        }

        .card-content {
            flex: 1;

            .card-value {
                font-size: 32px;
                font-weight: 600;
                margin-bottom: 8px;
                color: var(--health-text-primary, #1D2129);
            }

            .card-label {
                font-size: 14px;
                color: var(--health-text-secondary, #86909C);
                font-weight: 400;
                position: relative;
                margin-bottom: 4px;

                &::before {
                    content: '●';
                    margin-right: 6px;
                    font-size: 8px;
                    opacity: 0.6;
                }
            }

            .card-trend {
                font-size: 12px;
                color: #2563eb;
                font-weight: 400;
                opacity: 0.8;
                font-style: italic;
            }
        }
    }
}

// 图表行布局
.charts-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
    width: 100%;
    margin-top: 20px;

}

// 图表容器样式 - Arco Design Pro 风格
.chart-container {
    background: var(--health-bg-card, #FFFFFF);
    border-radius: var(--health-radius-md, 8px);
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
    overflow: hidden;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid var(--health-border-light, #F2F3F5);

    &:hover {
        box-shadow: var(--health-shadow-base, 0 2px 8px rgba(0, 0, 0, 0.08));
        border-color: var(--health-border, #E5E6EB);
    }

    &.full-width {
        grid-column: 1 / -1;
    }
}

// 图表头部 - Arco Design Pro 风格
.chart-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--health-border-light, #F2F3F5);
    background: var(--health-bg-light, #F7F8FA);

    .chart-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--health-text-primary, #1D2129);
        margin: 0;
    }

    .chart-desc {
        font-size: 13px;
        color: var(--health-text-secondary, #86909C);
        margin: 4px 0 0 0;
        line-height: 1.4;
    }
}

// 图表内容区域
.chart-content {
    padding: 20px;

    .chart-canvas {
        width: 100%;
        height: 300px;

        &.large {
            height: 400px;
        }
    }
}

// 各个分析区域的特殊样式
.user-analysis-section,
.health-analysis-section,
.diet-sport-section,
.engagement-section,
.food-section,
.advanced-section {
    margin-bottom: 40px;
}

// 响应式设计
@media (max-width: 768px) {
    .dashboard-container {
        padding: 15px;
    }

    .page-header .page-title {
        font-size: 24px;
    }

    .section-title {
        font-size: 20px;
    }

    .overview-cards {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
    }

    .overview-card {
        padding: 15px;

        .card-icon {
            font-size: 36px;
            margin-right: 15px;
        }

        .card-content .card-value {
            font-size: 24px;
        }
    }

    .charts-row {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    .chart-container {
        margin-bottom: 15px;
    }

    .chart-content .chart-canvas {
        height: 250px;

        &.large {
            height: 300px;
        }
    }
}

// 小屏设备优化
@media (max-width: 480px) {
    .dashboard-container {
        padding: 10px;
    }

    .overview-cards {
        grid-template-columns: 1fr;
    }

    .overview-card {
        flex-direction: column;
        text-align: center;

        .card-icon {
            margin-right: 0;
            margin-bottom: 10px;
        }
    }

    .chart-header {
        padding: 15px;
    }

    .chart-content {
        padding: 15px;

        .chart-canvas {
            height: 200px;

            &.large {
                height: 250px;
            }
        }
    }
}

// 加载动画
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.overview-section,
.user-analysis-section,
.health-analysis-section,
.diet-sport-section,
.engagement-section,
.food-section,
.advanced-section {
    animation: fadeInUp 0.6s ease-out;
}

// 滚动条样式
::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
}

::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;

    &:hover {
        background: #a8a8a8;
    }
}
</style>
