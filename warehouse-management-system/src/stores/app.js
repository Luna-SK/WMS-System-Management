import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    // 侧边栏是否折叠
    sidebarCollapsed: false,
    // 设备类型
    device: 'desktop',
    // 加载状态
    loading: false
  }),

  getters: {
    // 是否为移动设备
    isMobile: (state) => state.device === 'mobile'
  },

  actions: {
    /**
     * 切换侧边栏折叠状态
     */
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },

    /**
     * 设置侧边栏折叠状态
     * @param {Boolean} collapsed
     */
    setSidebarCollapsed(collapsed) {
      this.sidebarCollapsed = collapsed
    },

    /**
     * 设置设备类型
     * @param {String} device - desktop | mobile
     */
    setDevice(device) {
      this.device = device
    },

    /**
     * 设置加载状态
     * @param {Boolean} loading
     */
    setLoading(loading) {
      this.loading = loading
    }
  }
})
