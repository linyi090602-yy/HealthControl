<template>
  <div class="app-container">
    <!-- 路由视图 -->
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style  lang="scss">
:root {
  --content-width: 95%;
}

/* 应用容器样式 - Arco Design Pro 风格 */
.app-container {
  background-color: var(--health-bg-light, #F7F8FA);
  min-height: 100vh;
  width: 100%;
}

/* 面包屑导航样式 */
.breadcrumb {
  display: flex;
  align-items: center;
  font-size: 14px;
  margin-bottom: 20px;

  &-label {
    font-weight: bold;
    margin-right: 10px;
  }
}


.box-card {
  margin-bottom: 20px;
}
</style> 