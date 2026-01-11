<template>
  <div class="sidebar-container">
    <div class="sidebar-logo">
      <h2 v-if="!appStore.sidebarCollapsed">仓库管理</h2>
      <h2 v-else>WMS</h2>
    </div>

    <el-menu
      :default-active="activeMenu"
      :collapse="appStore.sidebarCollapsed"
      :unique-opened="true"
      router
      class="sidebar-menu"
    >
      <template v-for="route in menuRoutes" :key="route.path">
        <!-- 有子菜单 -->
        <el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
          <template #title>
            <el-icon v-if="route.meta?.icon">
              <component :is="route.meta.icon" />
            </el-icon>
            <span>{{ route.meta?.title }}</span>
          </template>
          <el-menu-item
            v-for="child in route.children"
            :key="child.path"
            :index="route.path === '/base-data' ? `/base-data/${child.path}` : child.path"
          >
            {{ child.meta?.title }}
          </el-menu-item>
        </el-sub-menu>

        <!-- 无子菜单 -->
        <el-menu-item v-else :index="route.path">
          <el-icon v-if="route.meta?.icon">
            <component :is="route.meta.icon" />
          </el-icon>
          <template #title>{{ route.meta?.title }}</template>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

// 菜单路由（从路由配置中获取）
const menuRoutes = computed(() => {
  return [
    {
      path: '/dashboard',
      meta: { title: '首页工作台', icon: 'HomeFilled' }
    },
    {
      path: '/material',
      meta: { title: '物料管理', icon: 'Box' }
    },
    {
      path: '/stock',
      meta: { title: '库存管理', icon: 'Grid' }
    },
    {
      path: '/stock-in',
      meta: { title: '入库管理', icon: 'Upload' }
    },
    {
      path: '/stock-out',
      meta: { title: '出库管理', icon: 'Download' }
    },
    {
      path: '/base-data',
      meta: { title: '基础数据', icon: 'Setting' },
      children: [
        {
          path: 'warehouse',
          meta: { title: '仓库管理' }
        }
      ]
    },
    {
      path: '/statistics',
      meta: { title: '数据统计', icon: 'TrendCharts' }
    }
  ]
})

// 当前激活的菜单
const activeMenu = computed(() => {
  return route.path
})
</script>

<style scoped>
.sidebar-container {
  height: 100%;
  background: #304156;
  overflow-x: hidden;
  overflow-y: auto;
}

.sidebar-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #2b3a4b;
  color: #fff;
}

.sidebar-logo h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.sidebar-menu {
  border: none;
  background: #304156;
}

.sidebar-menu:not(.el-menu--collapse) {
  width: 200px;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  color: #bfcbd9;
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background-color: #263445 !important;
  color: #fff;
}

:deep(.el-menu-item.is-active) {
  background-color: #409eff !important;
  color: #fff;
}

:deep(.el-sub-menu .el-menu-item) {
  min-width: 0;
  background-color: #1f2d3d !important;
}

:deep(.el-sub-menu .el-menu-item:hover) {
  background-color: #001528 !important;
}
</style>
