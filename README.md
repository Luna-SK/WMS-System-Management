# 企业仓库管理系统 - 完整项目

这是一个完整的企业仓库管理系统，包含前端应用和 Mock 后端服务。

## 📁 项目结构

```
.
├── warehouse-management-system/   # 前端项目 (Vue 3 + Vite)
│   ├── src/
│   │   ├── api/                  # API 接口封装
│   │   ├── components/           # 组件
│   │   ├── router/               # 路由
│   │   ├── stores/               # 状态管理
│   │   ├── utils/                # 工具函数
│   │   └── views/                # 页面
│   ├── package.json
│   └── README.md
│
├── mock-server/                   # Mock 后端服务 (JSON Server)
│   ├── db.json                   # 模拟数据库
│   ├── routes.json               # 路由映射
│   ├── middleware.js             # 中间件
│   ├── package.json
│   └── README.md
│
├── start-dev.sh                   # 快速启动脚本 (macOS/Linux)
└── README.md                      # 项目总说明
```

## 🚀 快速开始

### 方式一：使用启动脚本（推荐）

**macOS/Linux:**

```bash
chmod +x start-dev.sh
./start-dev.sh
```

**Windows:**
需要分别启动前端和后端（见方式二）

### 方式二：手动启动

**1. 启动 Mock Server**

```bash
cd mock-server
npm install
npm start
```

Mock Server 运行在: http://localhost:3000

**2. 启动前端项目**

```bash
cd warehouse-management-system
npm install
npm run dev
```

前端应用运行在: http://localhost:5173

### 3. 访问系统

打开浏览器访问: http://localhost:5173

**测试账号:**
- 用户名: `admin`
- 密码: `123456`

## ✨ 功能特性

### 已实现功能 ✅

#### 1. **页面加载优化**

- ✅ 路由懒加载（所有页面按需加载）
- ✅ Keep-alive 组件缓存
- ✅ Loading 状态显示
- ✅ Vite 代码分割优化

#### 2. **操作权限控制**

- ✅ 路由守卫（未登录自动跳转）
- ✅ Token 认证机制
- ✅ 请求自动携带 Token
- ✅ Token 过期处理

#### 3. **库存预警提示**

- ✅ 首页预警列表展示
- ✅ 库存页面状态标识（低库存红色标记）
- ✅ 预警数据接口
- ✅ 实时预警提醒

#### 4. **数据导出**

- ✅ Excel 格式导出（物料、库存、入库、出库）
- ✅ 自动格式化（日期、金额）
- ✅ 自定义列配置
- ✅ **图表导出 - 双格式支持** 🆕
  - PNG 高清图片（4张图合成，7380×3960像素）
  - HTML 交互报表（完整保留ECharts交互功能，可离线查看）

### 核心模块

1. **登录认证** - 用户登录/登出、Token 管理
2. **首页工作台** - 统计卡片、预警列表、趋势图表
3. **物料管理** - 物料 CRUD、批量删除、数据导出
4. **库存管理** - 库存查询、预警标识、数据导出
5. **入库管理** - 入库单管理、自动生成单号
6. **出库管理** - 出库单管理、库存校验
7. **仓库管理** - 基础数据维护
8. **数据统计** - 可视化图表（饼图、折线图、柱状图）+ 图表导出（PNG/HTML）

## 🛠️ 技术栈

### 前端

- **Vue 3.4** - 渐进式 JavaScript 框架
- **Vite 5** - 下一代前端构建工具
- **Element Plus** - Vue 3 UI 组件库
- **Pinia** - Vue 3 状态管理
- **Vue Router 4** - 官方路由管理器
- **Axios** - HTTP 请求库
- **ECharts** - 数据可视化图表
- **XLSX** - Excel 数据导出

### 后端 Mock

- **JSON Server** - 零编码 REST API
- **自定义中间件** - 统一响应格式

## 📋 系统功能

系统包含以下功能模块：

- 登录页面
- 首页工作台（统计卡片 + 图表）
- 物料管理（表格 + CRUD）
- 库存管理（预警标识）
- 入库管理
- 出库管理
- 仓库管理
- 数据统计（可视化图表 + 双格式导出）

## 📝 开发说明

### 目录说明

**前端项目核心目录:**

```
src/
├── api/          # 所有 API 接口定义
├── components/   # 公共组件（布局组件）
├── router/       # 路由配置（含路由守卫）
├── stores/       # Pinia 状态管理
├── utils/        # 工具函数（验证、格式化、导出等）
└── views/        # 业务页面组件
```

**Mock Server 核心文件:**

```
mock-server/
├── db.json         # 数据源（15条物料、10条库存等）
├── routes.json     # URL 路由映射
├── middleware.js   # 响应包装中间件
└── package.json    # 依赖配置
```

### 开发规范

- 使用 Vue 3 Composition API
- 优先使用 `<script setup>` 语法
- 组件命名：大驼峰（PascalCase）
- 变量命名：小驼峰（camelCase）
- 必要的注释和文档

### 接口规范

所有接口响应统一格式：

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {}
}
```

状态码：

- 200: 成功
- 400: 参数错误
- 401: 未登录
- 500: 服务器错误

## 🔧 常见问题

### 1. 端口被占用

修改端口配置：

- 前端：`vite.config.js` 中的 `server.port`
- 后端：`mock-server/package.json` 中的 `--port`

### 2. 跨域问题

已配置 Vite 代理，正常情况不会出现跨域问题。

### 3. Mock 数据修改

编辑 `mock-server/db.json` 文件，重启 Mock Server 生效。

### 4. 添加新页面

1. 在 `src/views/` 创建页面组件
2. 在 `src/router/index.js` 添加路由
3. 在 `src/components/Layout/Sidebar.vue` 添加菜单项

## 📦 生产构建

```bash
cd warehouse-management-system
npm run build
```

构建产物在 `dist/` 目录。

## 🌟 项目亮点

1. **现代化技术栈** - Vue 3 + Vite 最新技术
2. **完整功能实现** - 8 大核心模块全部实现
3. **优秀的用户体验** - Loading、提示、验证反馈
4. **数据可视化** - ECharts 图表集成 + 双格式导出
5. **Mock 后端** - 零编码快速验证前端功能
6. **代码规范** - 清晰的注释和模块化设计
7. **响应式设计** - 适配主流分辨率

## 📚 文档

- [前端项目 README](warehouse-management-system/README.md)
- [Mock Server README](mock-server/README.md)
