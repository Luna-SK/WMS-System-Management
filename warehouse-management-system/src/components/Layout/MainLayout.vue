<template>
  <el-container class="main-layout">
    <!-- 侧边栏 -->
    <el-aside :width="asideWidth">
      <Sidebar />
    </el-aside>

    <!-- 主内容区 -->
    <el-container class="main-container">
      <!-- 顶部导航栏 -->
      <el-header height="60px">
        <Header />
      </el-header>

      <!-- 面包屑 -->
      <Breadcrumb />

      <!-- 内容区域 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade-transform" mode="out-in">
            <keep-alive>
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
import Breadcrumb from './Breadcrumb.vue'

const appStore = useAppStore()

// 侧边栏宽度
const asideWidth = computed(() => {
  return appStore.sidebarCollapsed ? '64px' : '200px'
})
</script>

<style scoped>
.main-layout {
  height: 100vh;
}

.el-aside {
  transition: width 0.3s;
  overflow-x: hidden;
}

.main-container {
  background: #f0f2f5;
}

.main-content {
  padding: 0;
  overflow-y: auto;
}

/* 页面切换动画 */
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
