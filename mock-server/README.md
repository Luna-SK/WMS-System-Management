# Mock Server 使用说明

这是一个基于 JSON Server 的 Mock 后端服务，用于前端开发和功能验证。

## 快速开始

### 1. 安装依赖

```bash
cd mock-server
npm install
```

### 2. 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动

### 3. 前端配置

前端项目的 `.env.development` 文件已配置代理：

```
VITE_API_BASE_URL=/api
```

Vite 会自动将 `/api` 代理到 `http://localhost:3000/api`

## API 接口说明

### 认证接口

**登录**
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456"
}

响应:
{
  "code": 200,
  "msg": "登录成功",
  "data": {
    "token": "mock-token-xxx",
    "userInfo": {
      "id": 1,
      "username": "admin",
      "name": "管理员",
      "roles": ["admin"]
    }
  }
}
```

**登出**
```
POST /api/v1/auth/logout

响应:
{
  "code": 200,
  "msg": "登出成功",
  "data": null
}
```

### 物料管理

**获取物料列表**
```
GET /api/v1/materials?page=1&size=10&keyword=螺丝&category=原材料
```

**获取单个物料**
```
GET /api/v1/materials/1
```

**新增物料**
```
POST /api/v1/materials
Content-Type: application/json

{
  "code": "M016",
  "name": "新物料",
  "specification": "规格",
  "unit": "个",
  "category": "原材料",
  "price": 10.5,
  "remark": "备注"
}
```

**更新物料**
```
PUT /api/v1/materials/1
PATCH /api/v1/materials/1
```

**删除物料**
```
DELETE /api/v1/materials/1
```

### 库存管理

```
GET /api/v1/stocks?page=1&size=10&keyword=&warehouseId=1
GET /api/v1/stocks/1
```

### 入库管理

```
GET /api/v1/stock-in?page=1&size=10&keyword=&startDate=&endDate=
POST /api/v1/stock-in
DELETE /api/v1/stock-in/1
```

### 出库管理

```
GET /api/v1/stock-out?page=1&size=10
POST /api/v1/stock-out
DELETE /api/v1/stock-out/1
```

### 仓库管理

```
GET /api/v1/warehouses?page=1&size=10
POST /api/v1/warehouses
PUT /api/v1/warehouses/1
DELETE /api/v1/warehouses/1
```

### 统计接口

**首页统计**
```
GET /api/v1/statistics/dashboard

响应:
{
  "code": 200,
  "msg": "操作成功",
  "data": {
    "totalMaterials": 156,
    "totalStock": 8520,
    "todayStockIn": 320,
    "todayStockOut": 180
  }
}
```

**库存预警列表**
```
GET /api/v1/statistics/warning?page=1&size=5
```

**库存分布**
```
GET /api/v1/statistics/distribution
```

**出入库趋势**
```
GET /api/v1/statistics/trend
```

**TOP物料**
```
GET /api/v1/statistics/top
```

## 数据说明

### 初始数据

- **物料**: 15条记录（原材料、半成品、成品）
- **库存**: 10条记录（包含预警数据）
- **入库记录**: 5条
- **出库记录**: 4条
- **仓库**: 3个仓库

### 预警数据

系统包含 3 条低库存预警数据：
- 螺丝钉M8: 当前50个，最低100个
- 不锈钢管: 当前15米，最低20米
- 铝板: 当前30kg，最低50kg

### 测试账号

```
用户名: admin
密码: 123456
```

## 特性说明

### 自动功能

1. **RESTful API**: 自动支持 GET、POST、PUT、PATCH、DELETE
2. **分页**: 支持 `_page` 和 `_limit` 参数
3. **排序**: 支持 `_sort` 和 `_order` 参数
4. **过滤**: 支持任意字段过滤
5. **搜索**: 支持 `q` 参数全文搜索
6. **关联**: 支持 `_embed` 和 `_expand` 关联查询

### 响应格式包装

所有响应都会自动包装成统一格式：

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": { ... }
}
```

### 数据持久化

- 数据修改会实时保存到 `db.json`
- 重启服务器可恢复初始数据（重新从模板加载）

## 常见问题

### 1. 端口被占用

修改 `package.json` 中的端口号：

```json
"start": "json-server --watch db.json --port 3001 ..."
```

同时修改前端 `vite.config.js` 中的代理配置。

### 2. 跨域问题

JSON Server 默认启用 CORS，如有问题检查：
- 浏览器控制台错误信息
- Vite 代理配置是否正确

### 3. 数据丢失

每次启动都会使用 `db.json` 的数据。如需保留修改：
- 备份修改后的 `db.json`
- 或使用真实数据库

### 4. 接口404

检查：
- URL 路径是否正确
- `routes.json` 映射是否正确
- Mock Server 是否正常运行

## 高级用法

### 自定义中间件

在 `middleware.js` 中添加自定义逻辑：

```javascript
module.exports = (req, res, next) => {
  // 自定义处理逻辑
  if (req.path === '/custom') {
    res.json({ custom: 'response' })
    return
  }
  next()
}
```

### 添加延迟

模拟网络延迟：

```bash
json-server --watch db.json --delay 1000
```

### 查看请求日志

JSON Server 会自动打印所有请求日志。

## 注意事项

1. 仅用于开发环境，不要用于生产
2. 数据保存在内存中，重启会重置
3. 不支持复杂的业务逻辑验证
4. Token 验证是模拟的，不做真实校验
5. 分页参数使用 JSON Server 默认的 `_page` 和 `_limit`

## 下一步

Mock Server 搭建完成后：

1. 启动 Mock Server: `cd mock-server && npm start`
2. 启动前端项目: `cd warehouse-management-system && npm run dev`
3. 访问: http://localhost:5173
4. 使用 admin/123456 登录

祝开发顺利！🎉
