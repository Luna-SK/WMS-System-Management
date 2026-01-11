# 企业仓库管理系统

基于 Vue 3 + Vite + Element Plus 开发的现代化仓库管理系统前端项目。

## 技术栈

- **核心框架**: Vue 3.x (Composition API)
- **构建工具**: Vite 5.x
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由管理**: Vue Router 4.x
- **HTTP 请求**: Axios
- **图表可视化**: ECharts
- **日期处理**: Day.js
- **数据导出**: XLSX

## 功能模块

### 1. 登录认证
- 用户登录/登出
- Token 认证
- 路由守卫

### 2. 首页工作台
- 关键指标统计卡片
- 库存预警列表
- 近期动态
- 出入库趋势图表
- 快捷操作入口

### 3. 物料管理
- 物料列表查询
- 新增/编辑/删除物料
- 批量删除
- 数据导出

### 4. 库存管理
- 库存列表查询
- 库存预警标识
- 多条件筛选
- 数据导出

### 5. 入库管理
- 入库单列表
- 新增入库单
- 自动生成单号
- 数据导出

### 6. 出库管理
- 出库单列表
- 新增出库单
- 库存校验
- 数据导出

### 7. 基础数据管理
- 仓库管理（增删改查）

### 8. 数据统计
- 库存分布饼图
- 出入库趋势折线图
- TOP10物料柱状图

## 项目结构

```
warehouse-management-system/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   │   ├── request.js    # Axios 封装
│   │   ├── auth.js       # 认证接口
│   │   ├── material.js   # 物料接口
│   │   ├── stock.js      # 库存接口
│   │   ├── stockIn.js    # 入库接口
│   │   ├── stockOut.js   # 出库接口
│   │   ├── warehouse.js  # 仓库接口
│   │   └── statistics.js # 统计接口
│   ├── assets/           # 资源文件
│   │   └── styles/       # 样式文件
│   ├── components/       # 公共组件
│   │   └── Layout/       # 布局组件
│   ├── router/           # 路由配置
│   ├── stores/           # Pinia 状态管理
│   ├── utils/            # 工具函数
│   │   ├── auth.js      # 权限工具
│   │   ├── validate.js  # 表单验证
│   │   ├── format.js    # 数据格式化
│   │   └── export.js    # 数据导出
│   ├── views/            # 页面组件
│   │   ├── Login/       # 登录
│   │   ├── Dashboard/   # 工作台
│   │   ├── Material/    # 物料管理
│   │   ├── Stock/       # 库存管理
│   │   ├── StockIn/     # 入库管理
│   │   ├── StockOut/    # 出库管理
│   │   ├── BaseData/    # 基础数据
│   │   └── Statistics/  # 数据统计
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── .env.development     # 开发环境变量
├── .env.production      # 生产环境变量
├── index.html
├── package.json
├── vite.config.js       # Vite 配置
└── README.md
```

## 开发指南

### 环境要求

- Node.js >= 16.x
- npm >= 7.x

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 后端接口约定

### 接口基础路径
```
/api/v1
```

### 统一响应格式
```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {}
}
```

### 状态码说明
- 200: 成功
- 400: 参数错误
- 401: 未登录/Token 过期
- 500: 服务器异常

### 分页参数
- page: 页码（默认 1）
- size: 每页数量（默认 10）

## 主要功能说明

### 1. 路由守卫
- 未登录自动跳转到登录页
- 已登录访问登录页自动跳转首页
- 动态设置页面标题

### 2. 请求拦截
- 自动添加 Token 到请求头
- 统一处理响应错误
- 自动提示错误信息

### 3. 表单验证
- 内置常用验证规则
- 支持自定义验证规则
- 统一的错误提示

### 4. 数据导出
- 支持导出 Excel 格式
- 可自定义列配置
- 自动格式化数据

### 5. 图表可视化
- 使用 ECharts 实现
- 支持响应式布局
- 自动适配容器大小

## 开发规范

### 命名规范
- 组件名：大驼峰（PascalCase）
- 文件名：小驼峰（camelCase）或短横线（kebab-case）
- 变量名：小驼峰（camelCase）
- 常量名：大写下划线（UPPER_SNAKE_CASE）

### 代码风格
- 使用 Composition API
- 优先使用 `<script setup>` 语法
- 合理拆分组件
- 添加必要的注释

### Git 提交规范
- feat: 新功能
- fix: 修复 bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建/工具链相关

## 默认账号

```
用户名: admin
密码: 123456
```

## 浏览器支持

- Chrome >= 90
- Firefox >= 88
- Safari >= 14
- Edge >= 90

## 注意事项

1. 本项目为前端项目，需要配合后端 API 使用
2. 开发环境下，API 请求会通过 Vite 代理转发到后端服务
3. 生产环境需要配置 Nginx 反向代理
4. 图表渲染需要容器有明确的宽高
5. 导出功能在某些浏览器可能需要用户授权

## 问题反馈

如有问题请提交 Issue 或联系开发团队。

## 开发团队

前端开发：基于 Vue 3 + Vite 技术栈

## 许可证

本项目仅供学习使用
