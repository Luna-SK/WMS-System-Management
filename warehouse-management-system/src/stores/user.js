import { defineStore } from 'pinia'
import { login as loginApi, logout as logoutApi, getUserInfo as getUserInfoApi } from '@/api/auth'
import { setToken, removeToken, setUserInfo, removeUserInfo, getUserInfo as getLocalUserInfo } from '@/utils/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: getLocalUserInfo() || null
  }),

  getters: {
    // 是否已登录
    isLoggedIn: (state) => !!state.token,
    // 用户名
    username: (state) => state.userInfo?.username || '',
    // 用户角色
    roles: (state) => state.userInfo?.roles || []
  },

  actions: {
    /**
     * 登录
     * @param {Object} loginForm - 登录表单 { username, password }
     */
    async login(loginForm) {
      try {
        const res = await loginApi(loginForm)
        const { token, userInfo } = res.data

        this.token = token
        this.userInfo = userInfo

        setToken(token)
        setUserInfo(userInfo)

        return res
      } catch (error) {
        console.error('登录失败:', error)
        throw error
      }
    },

    /**
     * 登出
     */
    async logout() {
      try {
        await logoutApi()
      } catch (error) {
        console.error('登出失败:', error)
      } finally {
        this.token = ''
        this.userInfo = null
        removeToken()
        removeUserInfo()
      }
    },

    /**
     * 获取用户信息
     */
    async getUserInfo() {
      try {
        const res = await getUserInfoApi()
        this.userInfo = res.data
        setUserInfo(res.data)
        return res
      } catch (error) {
        console.error('获取用户信息失败:', error)
        throw error
      }
    },

    /**
     * 重置状态
     */
    resetState() {
      this.token = ''
      this.userInfo = null
      removeToken()
      removeUserInfo()
    }
  }
})
