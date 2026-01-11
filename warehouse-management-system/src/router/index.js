import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'

// 路由配置
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/components/Layout/MainLayout.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: { title: '首页工作台', icon: 'HomeFilled' }
      },
      {
        path: 'material',
        name: 'Material',
        component: () => import('@/views/Material/index.vue'),
        meta: { title: '物料管理', icon: 'Box' }
      },
      {
        path: 'stock',
        name: 'Stock',
        component: () => import('@/views/Stock/index.vue'),
        meta: { title: '库存管理', icon: 'Grid' }
      },
      {
        path: 'stock-in',
        name: 'StockIn',
        component: () => import('@/views/StockIn/index.vue'),
        meta: { title: '入库管理', icon: 'Upload' }
      },
      {
        path: 'stock-out',
        name: 'StockOut',
        component: () => import('@/views/StockOut/index.vue'),
        meta: { title: '出库管理', icon: 'Download' }
      },
      {
        path: 'base-data',
        name: 'BaseData',
        meta: { title: '基础数据', icon: 'Setting' },
        children: [
          {
            path: 'warehouse',
            name: 'Warehouse',
            component: () => import('@/views/BaseData/Warehouse/index.vue'),
            meta: { title: '仓库管理' }
          }
        ]
      },
      {
        path: 'statistics',
        name: 'Statistics',
        component: () => import('@/views/Statistics/index.vue'),
        meta: { title: '数据统计', icon: 'TrendCharts' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound/index.vue'),
    meta: { title: '404' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 企业仓库管理系统` : '企业仓库管理系统'

  // 检查是否需要登录
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth !== false)

  if (requiresAuth) {
    const token = getToken()
    if (!token) {
      ElMessage.warning('请先登录')
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    } else {
      next()
    }
  } else {
    // 如果已登录，访问登录页时重定向到首页
    if (to.path === '/login' && getToken()) {
      next({ path: '/' })
    } else {
      next()
    }
  }
})

// 全局后置守卫
router.afterEach(() => {
  // 页面切换后滚动到顶部
  window.scrollTo(0, 0)
})

export default router
