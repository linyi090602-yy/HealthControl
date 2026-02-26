<template>
    <view class="password-edit-container">
        <!-- 健康主题背景 -->
        <view class="bg-decoration">
            <view class="health-circle health-circle-1"></view>
            <view class="health-circle health-circle-2"></view>
        </view>

        <!-- 导航栏 -->
        <uni-nav-bar :fixed="true" shadow background-color="#3b82f6" status-bar left-icon="left" left-text="返回"
            @clickLeft="goBack" title="修改密码" color="#ffffff" />

        <!-- 页面内容 -->
        <view class="page-content">
            <!-- 标题区域 -->
            <view class="header-section">
                <text class="page-title">修改密码</text>
                <text class="page-subtitle">为了您的账户安全，请定期更新密码</text>
            </view>

            <!-- 表单区域 -->
            <view class="form-section">
                <view class="form-container">
                    <uni-forms ref="editModalForm" :model="formData" :rules="rules" label-width="0">
                        <!-- 原始密码 -->
                        <view class="form-group">
                            <text class="form-label">原始密码</text>
                            <view class="input-wrapper">
                                <uni-easyinput type="password" v-model="formData.OrginPassword" placeholder="请输入原始密码"
                                    class="form-input" :inputBorder="false" />
                            </view>
                        </view>

                        <!-- 新密码 -->
                        <view class="form-group">
                            <text class="form-label">新密码</text>
                            <view class="input-wrapper">
                                <uni-easyinput type="password" v-model="formData.NewPassword" placeholder="请输入新密码"
                                    class="form-input" :inputBorder="false" />
                            </view>
                        </view>

                        <!-- 确认密码 -->
                        <view class="form-group">
                            <text class="form-label">确认密码</text>
                            <view class="input-wrapper">
                                <uni-easyinput type="password" v-model="formData.TwoPassword" placeholder="请再次输入新密码"
                                    class="form-input" :inputBorder="false" />
                            </view>
                        </view>

                        <!-- 提交按钮 -->
                        <button class="submit-button" @click="createOrEdit">
                            <text class="button-text">确认修改</text>
                        </button>
                    </uni-forms>

                    <!-- 安全提示 -->
                    <view class="security-tips">
                        <view class="tips-title">密码安全建议：</view>
                        <view class="tips-item">• 密码长度至少8位字符</view>
                        <view class="tips-item">• 包含字母、数字和特殊字符</view>
                        <view class="tips-item">• 避免使用生日、手机号等个人信息</view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup>
import { useCommonStore } from '@/store';
import { computed, reactive, ref } from 'vue';
import { Post } from "@/utils/http";
const commonStore = useCommonStore();
const editModalForm = ref(null);

// 表单数据
const formData = reactive({
    OrginPassword: '',
    NewPassword: '',
    TwoPassword: ''
});

// 表单验证规则
const rules = {
    OrginPassword: {
        rules: [{
            required: true,
            errorMessage: '请输入原始密码'
        }]
    },
    NewPassword: {
        rules: [{
            required: true,
            errorMessage: '请输入新密码'
        }]
    },
    TwoPassword: {
        rules: [{
            required: true,
            errorMessage: '请再次输入新密码'
        }]
    }
};

const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

// 方法
const goBack = () => {
    uni.navigateBack();
};

const createOrEdit = async () => {
    editModalForm.value.validate().then(async (res) => {
        const updatedUserInfo = {
            Id: UserId.value,
            OrginPassword: formData.OrginPassword,
            Password: formData.TwoPassword
        };

        const { Success } = await Post("/User/ChangePassword", updatedUserInfo);
        if (Success) {
            await commonStore.Logout();

        }

    });


};
</script>

<style scoped>
/* 全局页面样式 */
page {
    background-color: #f8fffe;
}

/* 密码编辑页面容器 */
.password-edit-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #e8f8f5 0%, #f0fdf4 50%, #ffffff 100%);
    position: relative;
    overflow: hidden;
}

/* 健康主题背景装饰 */
.bg-decoration {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
}

.health-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.08;
    background: linear-gradient(45deg, #3b82f6, #60a5fa);
}

.health-circle-1 {
    width: 400rpx;
    height: 400rpx;
    top: -100rpx;
    right: -100rpx;
    animation: gentle-float 20s ease-in-out infinite;
}

.health-circle-2 {
    width: 250rpx;
    height: 250rpx;
    bottom: -80rpx;
    left: -80rpx;
    animation: gentle-float 25s ease-in-out infinite reverse;
}

/* 页面内容容器 */
.page-content {
    position: relative;
    z-index: 1;
    padding-top: 120rpx;
    /* 为固定导航栏留出空间 */
}

/* 标题区域 */
.header-section {
    padding: 80rpx 0 60rpx;
    text-align: center;
}


.page-title {
    display: block;
    font-size: 42rpx;
    font-weight: 600;
    color: #1e40af;
    margin-bottom: 16rpx;
    letter-spacing: 2rpx;
}

.page-subtitle {
    display: block;
    font-size: 26rpx;
    color: #6b7280;
    opacity: 0.8;
    line-height: 1.5;
}

/* 表单区域 */
.form-section {
    padding: 0 40rpx;
}

.form-container {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 24rpx;
    padding: 50rpx 40rpx;
    box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.06);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.8);
}

/* 表单组样式 */
.form-group {
    margin-bottom: 40rpx;
}

.form-label {
    display: block;
    font-size: 28rpx;
    color: #374151;
    margin-bottom: 16rpx;
    font-weight: 500;
}

.input-wrapper {
    display: flex;
    align-items: center;
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12rpx;
    padding: 0 24rpx;
    transition: all 0.3s ease;
}

.input-wrapper:focus-within {
    border-color: #3b82f6;
    background: #ffffff;
    box-shadow: 0 0 0 3rpx rgba(59, 130, 246, 0.1);
}


.form-input {
    flex: 1;
    height: 88rpx;
}

/* 提交按钮 */
.submit-button {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #3b82f6, #60a5fa);
    border: none;
    border-radius: 44rpx;
    margin: 40rpx 0 30rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8rpx 24rpx rgba(59, 130, 246, 0.3);
    transition: all 0.3s ease;
}

.submit-button:active {
    transform: translateY(2rpx);
    box-shadow: 0 4rpx 12rpx rgba(59, 130, 246, 0.2);
}

.button-text {
    color: #ffffff;
    font-size: 32rpx;
    font-weight: 600;
    letter-spacing: 2rpx;
}

/* 安全提示区域 */
.security-tips {
    margin-top: 50rpx;
    padding: 30rpx;
    background: linear-gradient(135deg, #eff6ff, #dbeafe);
    border-radius: 16rpx;
    border: 1px solid rgba(59, 130, 246, 0.1);
}

.tips-title {
    font-size: 28rpx;
    color: #1e40af;
    font-weight: 600;
    margin-bottom: 20rpx;
}

.tips-item {
    font-size: 24rpx;
    color: #374151;
    line-height: 2;
    opacity: 0.8;
}

/* 动画效果 */
@keyframes gentle-float {

    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }

    50% {
        transform: translateY(-30rpx) rotate(3deg);
    }
}

/* 响应式适配 */
@media (max-width: 750rpx) {
    .form-container {
        margin: 0 20rpx;
        padding: 40rpx 30rpx;
    }

    .header-section {
        padding: 60rpx 0 40rpx;
    }

    .security-icon {
        font-size: 80rpx;
    }

    .page-title {
        font-size: 36rpx;
    }
}</style>