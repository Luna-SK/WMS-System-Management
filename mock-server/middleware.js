module.exports = (req, res, next) => {
  // 处理登录请求
  if (req.path === '/login' && req.method === 'POST') {
    const { username, password } = req.body
    if (username === 'admin' && password === '123456') {
      res.json({
        code: 200,
        msg: '登录成功',
        data: {
          token: 'mock-token-' + Date.now(),
          userInfo: {
            id: 1,
            username: 'admin',
            name: '管理员',
            roles: ['admin']
          }
        }
      })
      return
    } else {
      res.status(401).json({
        code: 401,
        msg: '用户名或密码错误',
        data: null
      })
      return
    }
  }

  // 处理登出请求
  if (req.path === '/logout' && req.method === 'POST') {
    res.json({
      code: 200,
      msg: '登出成功',
      data: null
    })
    return
  }

  // 处理获取用户信息请求
  if (req.path === '/userinfo' && req.method === 'GET') {
    res.json({
      code: 200,
      msg: '获取成功',
      data: {
        id: 1,
        username: 'admin',
        name: '管理员',
        roles: ['admin']
      }
    })
    return
  }

  // 处理统计接口 - 重写URL以便json-server能正确匹配
  if (req.path.startsWith('/v1/statistics/')) {
    const endpoint = req.path.replace('/v1/statistics/', '')
    const mapping = {
      'dashboard': '/dashboardStats',
      'warning': '/warningList',
      'distribution': '/stockDistribution',
      'trend': '/stockTrend',
      'top': '/topMaterials'
    }

    if (mapping[endpoint]) {
      req.url = mapping[endpoint] + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '')
    }
  }

  // 拦截响应，包装成统一格式
  const originalSend = res.send
  res.send = function (data) {
    try {
      const parsedData = JSON.parse(data)

      // 如果已经是包装格式，直接返回
      if (parsedData.code !== undefined) {
        return originalSend.call(this, data)
      }

      // 处理分页数据
      // json-server 分页时会在响应头中返回 x-total-count
      const totalCount = res.getHeader('X-Total-Count')

      let wrappedData
      if (totalCount) {
        // 分页数据格式
        wrappedData = {
          code: 200,
          msg: '操作成功',
          data: {
            list: parsedData,
            total: parseInt(totalCount)
          }
        }
      } else if (Array.isArray(parsedData)) {
        // 数组数据但没有分页
        wrappedData = {
          code: 200,
          msg: '操作成功',
          data: {
            list: parsedData,
            total: parsedData.length
          }
        }
      } else {
        // 单个对象或其他数据
        wrappedData = {
          code: 200,
          msg: '操作成功',
          data: parsedData
        }
      }

      return originalSend.call(this, JSON.stringify(wrappedData))
    } catch (e) {
      return originalSend.call(this, data)
    }
  }

  next()
}
