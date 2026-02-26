<template>
    <div class="admin-layout">
        <!-- 顶部导航栏 -->

        <el-header class="header">
            <div class="header-left">
                <div class="logo">
                    <div class="logo-image">
                        <img src="@/assets/logo.png" alt="系统logo">
                    </div>
                    <div class="logo-content">
                        <h1 class="system-title">个人健康小程序管理端</h1>
                        <p class="system-subtitle">呵护您的健康，从这里开始</p>
                    </div>
                </div>
            </div>
            <div class="header-right">
                <el-dropdown>
                    <div class="user-info">
                        <el-avatar :size="32" :src="UserInfo.ImageUrls || defaultAvatar" />
                        <div class="user-details">
                            <span class="username">{{ UserInfo.UserName }}</span>
                            <span class="role">{{ RoleType }}</span>
                        </div>
                        <el-icon><arrow-down /></el-icon>
                    </div>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click="handleUserInfo">
                                <el-icon>
                                    <User />
                                </el-icon>个人信息
                            </el-dropdown-item>
                            <el-dropdown-item @click="handlePasswordEdit">
                                <el-icon>
                                    <Lock />
                                </el-icon>修改密码
                            </el-dropdown-item>
                            <el-dropdown-item @click="handleLogout">
                                <el-icon>
                                    <SwitchButton />
                                </el-icon>退出登录
                            </el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
        </el-header>

        <!-- 主体内容区 -->
        <el-container class="main-container">
            <!-- 侧边栏 -->
            <aside class="custom-sidebar">
                <nav class="custom-menu">
                    <!-- 控制台 -->
                    <div class="menu-item" :class="{ active: isActiveRoute('/Admin/Home') }"
                        @click="navigateTo('/Admin/Home')">
                        <div class="menu-content">
                            <el-icon class="menu-icon"><DataAnalysis /></el-icon>
                            <span class="menu-text">数据可视化</span>
                        </div>
                        <div class="menu-indicator"></div>
                    </div>

                    <!-- 用户管理 -->
                    <div class="menu-group">
                        <div class="menu-item submenu-header" :class="{ expanded: expandedMenus.userManagement }"
                            @click="toggleSubmenu('userManagement')">
                            <div class="menu-content">
                                <el-icon class="menu-icon"><UserFilled /></el-icon>
                                <span class="menu-text">用户管理</span>
                                <el-icon class="expand-icon" :class="{ rotated: expandedMenus.userManagement }"><ArrowRight /></el-icon>
                            </div>
                        </div>
                        <transition name="submenu">
                            <div v-show="expandedMenus.userManagement" class="submenu-container">
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/UserList') }"
                                    @click="navigateTo('/Admin/UserList')">
                                    <el-icon class="submenu-icon"><User /></el-icon>
                                    <span class="submenu-text">账号管理</span>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- 饮食管理 -->
                    <div class="menu-group">
                        <div class="menu-item submenu-header" :class="{ expanded: expandedMenus.dietManagement }"
                            @click="toggleSubmenu('dietManagement')">
                            <div class="menu-content">
                                <el-icon class="menu-icon"><Food /></el-icon>
                                <span class="menu-text">饮食管理</span>
                                <el-icon class="expand-icon" :class="{ rotated: expandedMenus.dietManagement }"><ArrowRight /></el-icon>
                            </div>
                        </div>
                        <transition name="submenu">
                            <div v-show="expandedMenus.dietManagement" class="submenu-container">
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/FoodTypeList') }"
                                    @click="navigateTo('/Admin/FoodTypeList')">
                                    <el-icon class="submenu-icon"><Folder /></el-icon>
                                    <span class="submenu-text">食物分类</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/FoodList') }"
                                    @click="navigateTo('/Admin/FoodList')">
                                    <el-icon class="submenu-icon"><Food /></el-icon>
                                    <span class="submenu-text">食物管理</span>
                                </div>

                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/RecipeList') }"
                                    @click="navigateTo('/Admin/RecipeList')">
                                    <el-icon class="submenu-icon"><Document /></el-icon>
                                    <span class="submenu-text">食谱管理</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/DietRecordList') }"
                                    @click="navigateTo('/Admin/DietRecordList')">
                                    <el-icon class="submenu-icon"><EditPen /></el-icon>
                                    <span class="submenu-text">饮食记录</span>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- 运动管理 -->
                    <div class="menu-group">
                        <div class="menu-item submenu-header" :class="{ expanded: expandedMenus.sportManagement }"
                            @click="toggleSubmenu('sportManagement')">
                            <div class="menu-content">
                                <el-icon class="menu-icon"><Basketball /></el-icon>
                                <span class="menu-text">运动管理</span>
                                <el-icon class="expand-icon" :class="{ rotated: expandedMenus.sportManagement }"><ArrowRight /></el-icon>
                            </div>
                        </div>
                        <transition name="submenu">
                            <div v-show="expandedMenus.sportManagement" class="submenu-container">
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/SportList') }"
                                    @click="navigateTo('/Admin/SportList')">
                                    <el-icon class="submenu-icon"><Trophy /></el-icon>
                                    <span class="submenu-text">运动参考</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/SportUnitList') }"
                                    @click="navigateTo('/Admin/SportUnitList')">
                                    <el-icon class="submenu-icon"><Ruler /></el-icon>
                                    <span class="submenu-text">运动单位</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/SportRecordList') }"
                                    @click="navigateTo('/Admin/SportRecordList')">
                                    <el-icon class="submenu-icon"><EditPen /></el-icon>
                                    <span class="submenu-text">运动记录</span>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- 健康管理 -->
                    <div class="menu-group">
                        <div class="menu-item submenu-header" :class="{ expanded: expandedMenus.healthManagement }"
                            @click="toggleSubmenu('healthManagement')">
                            <div class="menu-content">
                                <el-icon class="menu-icon"><FirstAidKit /></el-icon>
                                <span class="menu-text">健康管理</span>
                                <el-icon class="expand-icon" :class="{ rotated: expandedMenus.healthManagement }"><ArrowRight /></el-icon>
                            </div>
                        </div>
                        <transition name="submenu">
                            <div v-show="expandedMenus.healthManagement" class="submenu-container">
                                <div class="submenu-item"
                                    :class="{ active: isActiveRoute('/Admin/HealthIndicatorTypeList') }"
                                    @click="navigateTo('/Admin/HealthIndicatorTypeList')">
                                    <el-icon class="submenu-icon"><Folder /></el-icon>
                                    <span class="submenu-text">指标分类</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/HealthIndicatorList') }"
                                    @click="navigateTo('/Admin/HealthIndicatorList')">
                                    <el-icon class="submenu-icon"><Monitor /></el-icon>
                                    <span class="submenu-text">健康指标</span>
                                </div>

                                <div class="submenu-item"
                                    :class="{ active: isActiveRoute('/Admin/HealthIndicatorRecordList') }"
                                    @click="navigateTo('/Admin/HealthIndicatorRecordList')">
                                    <el-icon class="submenu-icon"><EditPen /></el-icon>
                                    <span class="submenu-text">指标记录</span>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- 知识管理 -->
                    <div class="menu-group">
                        <div class="menu-item submenu-header" :class="{ expanded: expandedMenus.knowledgeManagement }"
                            @click="toggleSubmenu('knowledgeManagement')">
                            <div class="menu-content">
                                <el-icon class="menu-icon"><Reading /></el-icon>
                                <span class="menu-text">知识管理</span>
                                <el-icon class="expand-icon" :class="{ rotated: expandedMenus.knowledgeManagement }"><ArrowRight /></el-icon>
                            </div>
                        </div>
                        <transition name="submenu">
                            <div v-show="expandedMenus.knowledgeManagement" class="submenu-container">
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/HealthArticleTypeList') }"
                                    @click="navigateTo('/Admin/HealthArticleTypeList')">
                                    <el-icon class="submenu-icon"><PriceTag /></el-icon>
                                    <span class="submenu-text">知识分类</span>
                                </div>
                                <div class="submenu-item" :class="{ active: isActiveRoute('/Admin/HealthArticleList') }"
                                    @click="navigateTo('/Admin/HealthArticleList')">
                                    <el-icon class="submenu-icon"><Document /></el-icon>
                                    <span class="submenu-text">健康知识</span>
                                </div>

                            </div>
                        </transition>
                    </div>
                </nav>
            </aside>

            <!-- 主要内容区 -->
            <el-main class="main-content">
                <!-- 面包屑导航 -->
                <el-breadcrumb separator-class="el-icon-arrow-right" class="breadcrumb">
                    <el-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="index" :to="item.path">
                        {{ item.title }}
                    </el-breadcrumb-item>
                    <!-- 返回链接 -->
                    <span class="back-link" @click="goBack">
                        <el-icon>
                            <back />
                        </el-icon>返回
                    </span>
                </el-breadcrumb>
                <router-view></router-view>
            </el-main>

        </el-container>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/默认头像.png'; // 导入默认头像图片
import { useCommonStore } from '@/store';
import { ArrowDown, ArrowRight, Back, Basketball, DataAnalysis, Document, EditPen, FirstAidKit, Folder, Food, Lock, Monitor, PriceTag, Reading, SwitchButton, Trophy, User, UserFilled } from '@element-plus/icons-vue';
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const commonStore = useCommonStore();
const router = useRouter();

// 计算属性
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

// 控制侧边栏折叠状态
const isCollapse = ref(false)

// 控制子菜单展开状态
const expandedMenus = ref({
    userManagement: false,
    dietManagement: false,
    sportManagement: false,
    healthManagement: false,
    knowledgeManagement: false
})

// 切换子菜单展开状态
const toggleSubmenu = (menuKey) => {
    expandedMenus.value[menuKey] = !expandedMenus.value[menuKey]
}

// 判断路由是否激活
const isActiveRoute = (path) => {
    return route.path === path
}

// 导航到指定路由
const navigateTo = (path) => {
    if (route.path !== path) {
        router.push(path)
    }
}

// 面包屑数据
const breadcrumbList = ref([])
const route = useRoute()

// 监听路由变化，更新面包屑
watch(
    () => route.matched,
    (matched) => {
        // 如果不是首页，添加首页到面包屑
        if (!isHome(matched[0])) {
            breadcrumbList.value = [
                { title: '控制台', path: '/' },
                ...matched.map(item => ({
                    title: item.meta.title || item.name,
                    path: item.path
                }))
            ]
        } else {
            breadcrumbList.value = matched.map(item => ({
                title: item.meta.title || item.name,
                path: item.path
            }))
        }
    },
    { immediate: true }
)

function isHome(route) {
    return route.path === "/Admin";
}
function handleLogout() {
    commonStore.Logout();
    router.push("/Login");
}
function goBack() {
    router.back();
}
function handleUserInfo() {
    router.push("/Admin/UserPerson");
}
function handlePasswordEdit() {
    router.push("/Admin/PasswordEdit");
}
</script>

<style scoped lang="scss">
/* 整体布局样式 */
.admin-layout {
    height: 100vh;
    display: flex;
    flex-direction: column;
}

/* 顶部导航栏样式 - Arco Design Pro 风格 */
.header {
    background-color: var(--health-bg-card, #FFFFFF);
    border-bottom: 1px solid var(--health-border-light, #F2F3F5);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 60px;
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
}

/* 左侧区域样式 */
.header-left {
    display: flex;
    align-items: center;
}

/* Logo样式 */
.logo {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 5px 0;
}

.logo-image {
    height: 40px;
    display: flex;
    align-items: center;
}

.logo-image img {
    height: 100%;
    width: auto;
    object-fit: contain;
}

.logo-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.system-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--health-text-primary, #1D2129);
    margin: 0;
    line-height: 1.2;
}

.system-subtitle {
    font-size: 12px;
    color: var(--health-text-secondary, #86909C);
    margin: 0;
    line-height: 1.2;
}

/* 右侧用户信息样式 */
.header-right {
    display: flex;
    align-items: center;
}

.user-info {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    transition: background-color 0.3s;
}

.user-info:hover {
    background-color: var(--health-bg-hover, #F2F3F5);
}

.user-details {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
}

.username {
    font-size: 14px;
    color: var(--health-text-primary, #1D2129);
    font-weight: 500;
}

.role {
    font-size: 12px;
    color: var(--health-text-secondary, #86909C);
}

/* 下拉菜单项样式 */
:deep(.el-dropdown-menu__item) {
    display: flex;
    align-items: center;
    gap: 8px;
}

:deep(.el-dropdown-menu__item .el-icon) {
    margin-right: 4px;
}

/* 主体容器样式 */
.main-container {
    flex: 1;
    overflow: hidden;
}

/* 自定义侧边栏样式 - Arco Design Pro 风格 */
.custom-sidebar {
    width: 240px;
    min-width: 240px;
    max-width: 240px;
    background: var(--health-bg-card, #FFFFFF);
    height: 100%;
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
    border-right: 1px solid var(--health-border-light, #F2F3F5);
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
}

.custom-sidebar::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--health-primary);
    z-index: 1;
}

/* 自定义菜单容器 */
.custom-menu {
    padding: 15px 0;
    height: 100%;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(0, 0, 0, 0.1) transparent;
}

.custom-menu::-webkit-scrollbar {
    width: 4px;
}

.custom-menu::-webkit-scrollbar-track {
    background: transparent;
}

.custom-menu::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 2px;
}

/* 菜单组样式 */
.menu-group {
    margin-bottom: 2px;
}

/* 菜单项基础样式 */
.menu-item {
    position: relative;
    margin: 0 8px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
    width: calc(100% - 16px);
    box-sizing: border-box;
}

.menu-item:hover {
    background: #f5f7fa;
}

.menu-item.active {
    background: var(--health-primary, #165DFF);
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
}

.menu-item.active .menu-indicator {
    opacity: 1;
}

/* 菜单内容布局 */
.menu-content {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    color: #606266;
    position: relative;
    z-index: 2;
    width: 100%;
    box-sizing: border-box;
}

.menu-item.active .menu-content {
    color: #ffffff;
}

/* 菜单图标样式 */
.menu-icon {
    font-size: 18px;
    margin-right: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    transition: transform 0.3s ease;
}

.menu-item:hover .menu-icon {
    transform: scale(1.05);
}

/* 菜单文字样式 */
.menu-text {
    font-size: 14px;
    font-weight: 500;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
}

/* 激活指示器 */
.menu-indicator {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 20px;
    background: var(--el-color-primary);
    border-radius: 0 2px 2px 0;
    opacity: 0;
    transition: opacity 0.3s ease;
}

/* 展开图标样式 */
.expand-icon {
    font-size: 14px;
    margin-left: auto;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    color: #909399;
}

.expand-icon.rotated {
    transform: rotate(90deg);
    color: #606266;
}

.menu-item.active .expand-icon {
    color: #ffffff;
}

.menu-item.active .expand-icon.rotated {
    color: #ffffff;
}

/* 子菜单头部样式 */
.submenu-header {
    position: relative;
}

.submenu-header.expanded {
    background: #f5f7fa;
}

.submenu-header.expanded::after {
    content: '';
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: 0;
    height: 1px;
    background: #e4e7ed;
}

/* 子菜单容器样式 */
.submenu-container {
    margin-left: 16px;
    border-left: 2px solid #e4e7ed;
    position: relative;
    width: calc(100% - 16px);
    box-sizing: border-box;
}

/* 子菜单项样式 */
.submenu-item {
    display: flex;
    align-items: center;
    padding: 10px 16px;
    margin: 2px 8px 2px 0;
    border-radius: 6px;
    color: #909399;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    width: calc(100% - 8px);
    box-sizing: border-box;
}

.submenu-item::before {
    content: '';
    position: absolute;
    left: -18px;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 6px;
    background: #c0c4cc;
    border-radius: 50%;
    transition: all 0.3s ease;
}

.submenu-item:hover {
    background: #f5f7fa;
    color: #606266;
}

.submenu-item:hover::before {
    background: var(--el-color-primary);
}

.submenu-item.active {
    background: rgba(59, 130, 246, 0.08);
    color: var(--el-color-primary);
    font-weight: 600;
}

.submenu-item.active::before {
    background: var(--el-color-primary);
}

/* 子菜单图标样式 */
.submenu-icon {
    font-size: 16px;
    margin-right: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    transition: transform 0.3s ease;
}

.submenu-item:hover .submenu-icon {
    transform: scale(1.05);
}

/* 子菜单文字样式 */
.submenu-text {
    font-size: 13px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
    min-width: 0;
}

/* 子菜单展开收起动画 */
.submenu-enter-active,
.submenu-leave-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: top;
}

.submenu-enter-from,
.submenu-leave-to {
    opacity: 0;
    transform: scaleY(0.8) translateY(-10px);
    max-height: 0;
}

.submenu-enter-to,
.submenu-leave-from {
    opacity: 1;
    transform: scaleY(1) translateY(0);
    max-height: 500px;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .custom-sidebar {
        width: 200px;
    }

    .menu-text,
    .submenu-text {
        font-size: 12px;
    }

    .menu-icon {
        font-size: 16px;
        width: 20px;
    }

    .submenu-icon {
        font-size: 12px;
        width: 16px;
    }
}

/* 主内容区样式 - Arco Design Pro 风格 */
.main-content {
    background-color: var(--health-bg-light, #F7F8FA);
    padding: 20px;
    height: calc(100vh - 60px);
    overflow-y: scroll;
    box-sizing: border-box;
}

/* 面包屑样式 - Arco Design Pro 风格 */
.breadcrumb {
    margin-bottom: 20px;
    padding: 12px 16px;
    align-items: center;
    display: flex;
    background-color: var(--health-bg-card, #FFFFFF);
    border-radius: var(--health-radius-base, 6px);
    border: 1px solid var(--health-border-light, #F2F3F5);
    box-shadow: var(--health-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
}

/* 返回链接样式 */
.back-link {
    margin-left: auto;
    cursor: pointer;
    color: var(--el-color-primary);
    display: flex;
    align-items: center;
    gap: 4px;
}

.back-link:hover {
    color: #60a5fa;
}
</style>
