<template>
	<view>
		<!-- 顶部导航栏 -->
		<uni-nav-bar dark :fixed="true" shadow background-color="var(--primary-color)" status-bar title="个人中心" />

		<!-- 用户信息卡片 -->
		<view class="user-info-card" @click="navigateTo('/pages/Front/UserInfoEdit')">
			<view class="user-avatar-container">
				<image class="user-avatar" mode="aspectFill" :src="UserInfo.ImageUrls || defaultHeadImage"></image>
				<view class="user-details">
					<view class="user-name">{{ UserInfo.Name }}</view>
					<view class="user-role">{{ UserInfo.RoleTypeFormat }}</view>
					<view class="user-openid-container">
						<view class="user-openid bound" v-if="UserInfo.OpenId">
							<view class="status-dot bound-dot"></view>
							<text class="status-text">已绑定微信</text>
						</view>
						<view class="user-openid unbound" v-else>
							<view class="status-dot unbound-dot"></view>
							<text class="status-text">未绑定微信</text>
						</view>
					</view>
				</view>
			</view>
			<view class="arrow-icon"></view>
		</view>

		<!-- 功能菜单卡片 -->
		<view class="function-menu-section">
			<view class="menu-title">常用功能</view>
			<view class="menu-grid">
				<view class="menu-item" @click="navigateTo('/pages/Front/UserInfoEdit')">
					<view class="menu-icon-wrapper">
						<image :src="UserInfoIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">个人信息</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/PasswordEdit')">
					<view class="menu-icon-wrapper">
						<image :src="PasswordEditIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">密码修改</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/MyHealthArticleList')">
					<view class="menu-icon-wrapper">
						<image :src="MyHealthArticleIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">我的健康知识</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/MyRecipeList')">
					<view class="menu-icon-wrapper">
						<image :src="MyRecipeIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">我的食谱</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/CollectRecordList')">
					<view class="menu-icon-wrapper">
						<image :src="CollectRecordListIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">收藏记录</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/LikeRecordList')">
					<view class="menu-icon-wrapper">
						<image :src="LikeRecordListIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">点赞记录</text>
				</view>
				<view class="menu-item" @click="navigateTo('/pages/Front/WeChatBind')">
					<view class="menu-icon-wrapper">
						<image :src="WeChatBindIcon" class="menu-icon" mode="aspectFit"></image>
					</view>
					<text class="menu-text">微信绑定</text>
				</view>
			</view>
		</view>

		<!-- 退出按钮 -->
		<button class="logout-button" @click="logout">退出</button>
		<view style="height: 200upx;"></view>
		<footer-bar />
	</view>
</template>

<script setup>
import WeChatBindIcon from '@/assets/wx.png';
import UserInfoIcon from '@/assets/个人信息.png';
import MyHealthArticleIcon from '@/assets/健康知识.png';
import PasswordEditIcon from '@/assets/密码修改.png';
import CollectRecordListIcon from '@/assets/收藏.png';
import LikeRecordListIcon from '@/assets/点赞.png';
import MyRecipeIcon from '@/assets/食谱.png';
import userInfoIcon from '@/assets/默认头像.png';
import { useCommonStore } from '@/store';
import { computed, ref } from 'vue';

import { onLoad } from "@dcloudio/uni-app";

const commonStore = useCommonStore()
const defaultHeadImage = ref(userInfoIcon)

const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

// 页面加载时获取用户信息
onLoad(() => {
	if (commonStore.CheckIsLogin()) {
		setTimeout(() => {
			getUserInfo()
		}, 100)
	}
})

// 方法定义
const getUserInfo = async () => {
	await commonStore.GetInfo()
}

const logout = () => {
	commonStore.Logout()
}

const navigateTo = (url) => {
	uni.navigateTo({
		url: url
	})
}


</script>

<style lang="scss" scoped>
/* 用户信息卡片样式 */
.user-info-card {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 30rpx 40rpx;
	background-color: #fff;
	margin-bottom: 20rpx;
	border-radius: 0 0 20rpx 20rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.user-avatar-container {
	display: flex;
	align-items: center;
}

.user-avatar {
	width: 120rpx;
	height: 120rpx;
	border-radius: 60rpx;
	border: 4rpx solid #f5f5f5;
}

.user-details {
	margin-left: 24rpx;
}

.user-name {
	font-size: 40rpx;
	font-weight: 600;
	color: #333;
	margin-bottom: 8rpx;
}

.user-role {
	font-size: 26rpx;
	color: #fff;
	background-color: var(--primary-color);
	padding: 4rpx 16rpx;
	border-radius: 20rpx;
	display: inline-block;
}

/* 微信绑定状态样式 */
.user-openid-container {
	margin-top: 8rpx;
}

.user-openid {
	display: flex;
	align-items: center;
	padding: 4rpx 12rpx;
	border-radius: 16rpx;
	display: inline-flex;
}

.user-openid.bound {
	background-color: #eff6ff;
	border: 1rpx solid #52c41a;
}

.user-openid.unbound {
	background-color: #fff2f0;
	border: 1rpx solid #ff7875;
}

.status-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	margin-right: 8rpx;
}

.bound-dot {
	background-color: #52c41a;
}

.unbound-dot {
	background-color: #ff7875;
}

.status-text {
	font-size: 24rpx;
	font-weight: 500;
}

.bound .status-text {
	color: #389e0d;
}

.unbound .status-text {
	color: #cf1322;
}

.arrow-icon {
	width: 16rpx;
	height: 16rpx;
	border-top: 3rpx solid #a9acb3;
	border-right: 3rpx solid #a9acb3;
	transform: rotate(45deg);
}

/* 功能菜单区域样式 */
.function-menu-section {
	background-color: #fff;
	border-radius: 24rpx;
	margin: 20rpx 30rpx;
	padding: 30rpx 20rpx;
	box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

/* 菜单标题 */
.menu-title {
	font-size: 32rpx;
	font-weight: 600;
	color: #333;
	margin-bottom: 30rpx;
	padding-left: 10rpx;
}

/* 菜单网格布局 */
.menu-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 30rpx 20rpx;
	width: 100%;
}

/* 菜单项样式 */
.menu-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 20rpx 10rpx;
	border-radius: 16rpx;
	transition: all 0.3s ease;
}

.menu-item:active {
	background-color: #f5f5f5;
	transform: scale(0.95);
}

/* 图标容器 */
.menu-icon-wrapper {
	width: 100rpx;
	height: 100rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: #f8f9fa;
	border-radius: 20rpx;
	margin-bottom: 16rpx;
}

/* 菜单图标 */
.menu-icon {
	width: 64rpx;
	height: 64rpx;
}

/* 菜单文字 */
.menu-text {
	font-size: 26rpx;
	color: #333;
	font-weight: 500;
	text-align: center;
}

/* 退出按钮样式 */
.logout-button {
	width: 90%;
	height: 90rpx;
	line-height: 90rpx;
	margin: 60rpx auto;
	background-color: var(--primary-color);
	color: #fff;
	font-size: 32rpx;
	font-weight: 500;
	border-radius: 45rpx;
}

/* 底部间距 */
.bottom-spacer {
	height: 200rpx;
}
</style>