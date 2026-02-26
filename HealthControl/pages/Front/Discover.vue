<template>
    <view class="discover-container">
        <!-- 导航栏 -->
        <uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar title="发现" />

        <!-- 页面内容 -->
        <view class="content-wrapper">
            <!-- 功能入口区域 -->
            <view class="function-section">
                <view class="function-card" @click="ToHealthArticleList()">
                    <view class="function-icon health-knowledge">📚</view>
                    <text class="function-label">健康知识</text>
                    <text class="function-desc">了解更多健康资讯</text>
                </view>
                <view class="function-card" @click="ToRecipeList()">
                    <view class="function-icon recipe">🍲</view>
                    <text class="function-label">健康食谱</text>
                    <text class="function-desc">营养搭配更健康</text>
                </view>
                <view class="function-card" @click="ToHealthView()">
                    <view class="function-icon health-view">📉</view>
                    <text class="function-label">健康视图</text>
                    <text class="function-desc">数据可视化分析</text>
                </view>
                <view class="function-card" @click="ToAiAnalyse()">
                    <view class="function-icon ai-analyse">🧠</view>
                    <text class="function-label">AI分析</text>
                    <text class="function-desc">智能健康建议</text>
                </view>
            </view>

            <!-- 推荐食谱 -->
            <view class="section-card">
                <view class="section-title-section">
                    <view class="title-line"></view>
                    <text class="section-title-text">推荐食谱</text>
                    <view class="title-line"></view>
                </view>

                <view class="recipe-list">
                    <view v-if="hotRecipeList.length === 0" class="empty-state">
                        <text class="empty-text">暂无推荐食谱</text>
                    </view>
                    <view v-for="recipe in hotRecipeList" :key="recipe.Id" class="recipe-item" @click="goToRecipeDetail(recipe.Id)">
                        <view class="recipe-cover">
                            <image :src="recipe.Cover" class="cover-image" mode="aspectFill"></image>
                        </view>
                        <view class="recipe-info">
                            <text class="recipe-title">{{ recipe.Title || recipe.Name || '未命名食谱' }}</text>
                            <view class="recipe-meta">
                                <text class="meta-item">👁️ {{ recipe.ViewCount || 0 }}</text>
                                <text class="meta-item">❤️ {{ recipe.LikeCount || 0 }}</text>
                            </view>
                        </view>
                    </view>
                    <view v-if="hotRecipeList.length > 0" class="more-link-bottom" @click="ToRecipeList()">
                        <text class="more-text">更多</text>
                        <uni-icons type="arrowright" size="14" color="#60a5fa"></uni-icons>
                    </view>
                </view>
            </view>

            <!-- 热门健康知识 -->
            <view class="section-card">
                <view class="section-title-section">
                    <view class="title-line"></view>
                    <text class="section-title-text">热门健康知识</text>
                    <view class="title-line"></view>
                </view>

                <view class="article-list">
                    <view v-if="hotArticleList.length === 0" class="empty-state">
                        <text class="empty-text">暂无健康知识</text>
                    </view>
                    <view v-for="article in hotArticleList" :key="article.Id" class="article-item" @click="goToArticleDetail(article.Id)">
                        <view class="article-left">
                            <text class="article-title">{{ article.Title }}</text>
                            <view class="article-meta">
                                <text class="meta-item">{{ article.HealthArticleTypeDto?.Name || '未分类' }}</text>
                                <text class="meta-item">{{ article.ViewCount }}阅读</text>
                            </view>
                        </view>
                        <view class="article-cover" v-if="article.Cover">
                            <image :src="article.Cover" class="cover-image" mode="aspectFill"></image>
                        </view>
                    </view>
                </view>
            </view>
        </view>

        <footer-bar />
    </view>
</template>

<script setup>
import { useCommonStore } from '@/store';
import { Post } from '@/utils/http';
import { onLoad, onShow } from "@dcloudio/uni-app";
import { computed, ref } from 'vue';

// 获取store
const commonStore = useCommonStore();
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const UserId = computed(() => commonStore.UserId)

// 数据定义
const hotArticleList = ref([]);
const hotRecipeList = ref([]);

// 生命周期钩子
onLoad(async () => {
    await GetHotArticleListApi();
    await GetHotRecipeListApi();
});

onShow(async () => {
    // 页面显示时刷新数据
    await GetHotArticleListApi();
    await GetHotRecipeListApi();
});

// 获取热门健康知识
const GetHotArticleListApi = async () => {
    try {
        const response = await Post('/HealthArticle/List', {
            Page: 1,
            Limit: 5,
            AuditStatus: 2,
            SortItem: {
                FieldName: "ViewCount",
                IsAsc: false
            }
        });
        if (response.Success && response.Data && response.Data.Items) {
            hotArticleList.value = response.Data.Items;
        }
    } catch (error) {
        console.error('获取热门健康知识失败:', error);
        hotArticleList.value = [];
    }
};

// 获取推荐食谱
const GetHotRecipeListApi = async () => {
    try {
        const response = await Post('/Recipe/List', {
            Page: 1,
            Limit: 5,
            SortItem: {
                FieldName: "ViewCount",
                IsAsc: false
            }
        });
        if (response.Success && response.Data && response.Data.Items) {
            hotRecipeList.value = response.Data.Items;
        }
    } catch (error) {
        console.error('获取推荐食谱失败:', error);
        hotRecipeList.value = [];
    }
};

// 跳转到健康知识列表
const ToHealthArticleList = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthArticleList'
    });
};

// 跳转到食谱列表
const ToRecipeList = () => {
    uni.navigateTo({
        url: '/pages/Front/RecipeList'
    });
};

// 跳转到健康视图
const ToHealthView = () => {
    uni.navigateTo({
        url: '/pages/Front/HealthView'
    });
};

// 跳转到AI分析
const ToAiAnalyse = () => {
    uni.navigateTo({
        url: '/pages/Front/AiAnalyse'
    });
};

// 跳转到文章详情
const goToArticleDetail = (articleId) => {
    uni.navigateTo({
        url: `/pages/Front/HealthArticleDetail?HealthArticleId=${articleId}`
    });
};

// 跳转到食谱详情
const goToRecipeDetail = (recipeId) => {
    uni.navigateTo({
        url: `/pages/Front/RecipeDetail?RecipeId=${recipeId}`
    });
};
</script>

<style scoped lang="scss">
.discover-container {
    min-height: 100vh;
    background: linear-gradient(180deg, #fef2f2 0%, #ffffff 100%);
}

.content-wrapper {
    padding: 20rpx;
    padding-bottom: 140rpx;
}

/* 功能入口区域 */
.function-section {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20rpx;
    margin-bottom: 32rpx;
}

.function-card {
    background: #ffffff;
    border-radius: 24rpx;
    padding: 32rpx 24rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    border: 1rpx solid #f0f0f0;
    transition: all 0.3s ease;
}

.function-card:active {
    transform: scale(0.98);
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.12);
}

.function-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40rpx;
    margin-bottom: 16rpx;
}

.function-icon.health-knowledge {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
}

.function-icon.recipe {
    background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
}

.function-icon.health-view {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
}

.function-icon.ai-analyse {
    background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
}

.function-label {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    margin-bottom: 8rpx;
}

.function-desc {
    font-size: 22rpx;
    color: #666666;
    text-align: center;
}

/* 区块卡片 */
.section-card {
    background: #ffffff;
    border-radius: 24rpx;
    padding: 32rpx 24rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
    border: 1rpx solid #f0f0f0;
}

.section-title-section {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24rpx;
    position: relative;
}

.title-line {
    width: 60rpx;
    height: 2rpx;
    background: linear-gradient(90deg, transparent 0%, #60a5fa 100%);
    
    &:last-child {
        background: linear-gradient(90deg, #60a5fa 0%, transparent 100%);
    }
}

.section-title-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
    margin: 0 20rpx;
}

.more-link {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    gap: 4rpx;
}

.more-text {
    font-size: 24rpx;
    color: #60a5fa;
}

/* 文章列表 */
.article-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

.article-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx;
    background: #fafafa;
    border-radius: 16rpx;
    transition: all 0.3s ease;
}

.article-item:active {
    background: #f5f5f5;
    transform: scale(0.98);
}

.article-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8rpx;
}

.article-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

.article-meta {
    display: flex;
    gap: 16rpx;
    align-items: center;
}

.meta-item {
    font-size: 22rpx;
    color: #999999;
}

.article-cover {
    width: 120rpx;
    height: 80rpx;
    border-radius: 12rpx;
    overflow: hidden;
    margin-left: 16rpx;
    flex-shrink: 0;
}

.cover-image {
    width: 100%;
    height: 100%;
}

/* 食谱列表 */
.recipe-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}

.recipe-item {
    display: flex;
    align-items: center;
    gap: 20rpx;
    padding: 20rpx;
    background: #fafafa;
    border-radius: 16rpx;
    transition: all 0.3s ease;
}

.recipe-item:active {
    background: #f5f5f5;
    transform: scale(0.98);
}

.recipe-cover {
    width: 120rpx;
    height: 120rpx;
    border-radius: 16rpx;
    overflow: hidden;
    flex-shrink: 0;
}

.recipe-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12rpx;
}

.recipe-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

.recipe-meta {
    display: flex;
    gap: 16rpx;
    align-items: center;
}

.more-link-bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4rpx;
    margin-top: 16rpx;
    padding: 16rpx 0;
}

/* 空状态 */
.empty-state {
    padding: 60rpx 20rpx;
    text-align: center;
}

.empty-text {
    font-size: 26rpx;
    color: #999999;
}
</style>

