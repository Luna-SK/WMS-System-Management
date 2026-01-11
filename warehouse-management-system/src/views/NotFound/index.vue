<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <el-icon class="not-found-icon" :size="120">
        <WarningFilled />
      </el-icon>
      <h1>404</h1>
      <p>抱歉，您访问的页面不存在</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { WarningFilled } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.not-found-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
}

.not-found-content {
  text-align: center;
}

.not-found-icon {
  color: #f56c6c;
  margin-bottom: 20px;
}

.not-found-content h1 {
  font-size: 80px;
  font-weight: bold;
  color: #303133;
  margin: 20px 0;
}

.not-found-content p {
  font-size: 18px;
  color: #606266;
  margin-bottom: 30px;
}
</style>
