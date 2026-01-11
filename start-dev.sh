#!/bin/bash

echo "🚀 启动企业仓库管理系统开发环境"
echo "=================================="

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未检测到 Node.js，请先安装 Node.js"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo ""

# 启动 Mock Server
echo "📦 启动 Mock Server (端口 3000)..."
cd mock-server
if [ ! -d "node_modules" ]; then
    echo "📥 安装 Mock Server 依赖..."
    npm install
fi

# 后台启动 Mock Server
npm start &
MOCK_PID=$!
echo "✅ Mock Server 已启动 (PID: $MOCK_PID)"
echo ""

# 等待 Mock Server 启动
sleep 3

# 启动前端项目
cd ../warehouse-management-system
echo "🎨 启动前端项目 (端口 5173)..."
if [ ! -d "node_modules" ]; then
    echo "📥 安装前端依赖..."
    npm install
fi

npm run dev &
FRONT_PID=$!
echo "✅ 前端项目已启动 (PID: $FRONT_PID)"
echo ""

echo "=================================="
echo "🎉 开发环境启动完成！"
echo ""
echo "📍 访问地址:"
echo "   前端: http://localhost:5173"
echo "   后端: http://localhost:3000"
echo ""
echo "👤 测试账号:"
echo "   用户名: admin"
echo "   密码: 123456"
echo ""
echo "⚠️  按 Ctrl+C 停止所有服务"
echo "=================================="

# 等待进程
wait $MOCK_PID $FRONT_PID
