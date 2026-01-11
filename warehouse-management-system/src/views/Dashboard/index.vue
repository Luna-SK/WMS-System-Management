<template>
  <div class="app-container">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-card-icon" style="color: #409eff">
            <el-icon :size="40"><Box /></el-icon>
          </div>
          <div class="stat-card-title">物料总数</div>
          <div class="stat-card-value">{{ statistics.totalMaterials }}</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-card-icon" style="color: #67c23a">
            <el-icon :size="40"><Grid /></el-icon>
          </div>
          <div class="stat-card-title">库存总量</div>
          <div class="stat-card-value">{{ statistics.totalStock }}</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-card-icon" style="color: #e6a23c">
            <el-icon :size="40"><Upload /></el-icon>
          </div>
          <div class="stat-card-title">今日入库</div>
          <div class="stat-card-value">{{ statistics.todayStockIn }}</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-card-icon" style="color: #f56c6c">
            <el-icon :size="40"><Download /></el-icon>
          </div>
          <div class="stat-card-title">今日出库</div>
          <div class="stat-card-value">{{ statistics.todayStockOut }}</div>
        </div>
      </el-col>
    </el-row>

    <!-- 内容区域 -->
    <el-row :gutter="20" class="mt-20">
      <!-- 库存预警 -->
      <el-col :xs="24" :lg="12">
        <el-card class="dashboard-card">
          <template #header>
            <div class="card-header">
              <span>库存预警</span>
              <el-link type="primary" :underline="false" @click="goToStock">查看更多</el-link>
            </div>
          </template>
          <el-table
            v-loading="warningLoading"
            :data="warningList"
            stripe
            style="width: 100%"
            height="300"
          >
            <el-table-column prop="materialName" label="物料名称" />
            <el-table-column prop="warehouseName" label="仓库" width="120" />
            <el-table-column prop="quantity" label="当前库存" width="100" align="center" />
            <el-table-column prop="minStock" label="最低库存" width="100" align="center" />
            <el-table-column label="状态" width="80" align="center">
              <template #default="{ row }">
                <el-tag type="danger" size="small">低库存</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- 快捷操作 -->
      <el-col :xs="24" :lg="12">
        <el-card class="dashboard-card">
          <template #header>
            <span>快捷操作</span>
          </template>
          <div class="quick-actions">
            <el-button
              type="primary"
              :icon="Plus"
              @click="goToMaterial"
            >
              新增物料
            </el-button>
            <el-button
              type="success"
              :icon="Upload"
              @click="goToStockIn"
            >
              新增入库
            </el-button>
            <el-button
              type="warning"
              :icon="Download"
              @click="goToStockOut"
            >
              新增出库
            </el-button>
            <el-button
              :icon="TrendCharts"
              @click="goToStatistics"
            >
              数据统计
            </el-button>
          </div>

          <!-- 近期动态 -->
          <el-divider />
          <div class="recent-activities">
            <h4>近期动态</h4>
            <el-timeline>
              <el-timeline-item
                v-for="(activity, index) in recentActivities"
                :key="index"
                :timestamp="activity.time"
                placement="top"
              >
                {{ activity.content }}
              </el-timeline-item>
            </el-timeline>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 出入库趋势图 -->
    <el-row :gutter="20" class="mt-20">
      <el-col :span="24">
        <el-card class="dashboard-card">
          <template #header>
            <span>近7天出入库趋势</span>
          </template>
          <div ref="trendChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Box, Grid, Upload, Download, Plus, TrendCharts } from '@element-plus/icons-vue'
import { getDashboardStatistics, getStockWarningList } from '@/api/statistics'
import * as echarts from 'echarts'
import { formatDate } from '@/utils/format'

const router = useRouter()

const statistics = ref({
  totalMaterials: 0,
  totalStock: 0,
  todayStockIn: 0,
  todayStockOut: 0
})

const warningLoading = ref(false)
const warningList = ref([])

const recentActivities = ref([
  { time: formatDate(new Date(), 'HH:mm'), content: '物料 "螺丝钉M8" 入库 500 件' },
  { time: formatDate(new Date(Date.now() - 3600000), 'HH:mm'), content: '物料 "钢板5mm" 出库 200 件' },
  { time: formatDate(new Date(Date.now() - 7200000), 'HH:mm'), content: '新增物料 "不锈钢管" 到仓库' }
])

const trendChartRef = ref(null)
let trendChart = null

// 获取统计数据
const fetchStatistics = async () => {
  try {
    const res = await getDashboardStatistics()
    statistics.value = res.data
  } catch (error) {
    console.error('获取统计数据失败:', error)
    // 模拟数据
    statistics.value = {
      totalMaterials: 156,
      totalStock: 8520,
      todayStockIn: 320,
      todayStockOut: 180
    }
  }
}

// 获取库存预警列表
const fetchWarningList = async () => {
  warningLoading.value = true
  try {
    const res = await getStockWarningList({ page: 1, size: 5 })
    warningList.value = res.data.list || res.data
  } catch (error) {
    console.error('获取预警列表失败:', error)
    // 模拟数据
    warningList.value = [
      { materialName: '螺丝钉M8', warehouseName: '主仓库', quantity: 50, minStock: 100 },
      { materialName: '钢板5mm', warehouseName: '副仓库', quantity: 30, minStock: 50 },
      { materialName: '不锈钢管', warehouseName: '主仓库', quantity: 15, minStock: 20 }
    ]
  } finally {
    warningLoading.value = false
  }
}

// 初始化趋势图表
const initTrendChart = () => {
  if (!trendChartRef.value) return

  trendChart = echarts.init(trendChartRef.value)

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['入库', '出库']
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '入库',
        type: 'line',
        data: [320, 280, 450, 380, 420, 350, 400],
        smooth: true,
        itemStyle: { color: '#67c23a' }
      },
      {
        name: '出库',
        type: 'line',
        data: [180, 220, 190, 280, 250, 200, 230],
        smooth: true,
        itemStyle: { color: '#f56c6c' }
      }
    ]
  }

  trendChart.setOption(option)

  // 响应式
  window.addEventListener('resize', () => {
    trendChart?.resize()
  })
}

// 路由跳转
const goToMaterial = () => router.push('/material')
const goToStock = () => router.push('/stock')
const goToStockIn = () => router.push('/stock-in')
const goToStockOut = () => router.push('/stock-out')
const goToStatistics = () => router.push('/statistics')

onMounted(() => {
  fetchStatistics()
  fetchWarningList()
  initTrendChart()
})

onUnmounted(() => {
  trendChart?.dispose()
})
</script>

<style scoped>
.stat-cards {
  margin-bottom: 20px;
}

.stat-card {
  margin-bottom: 20px;
}

.dashboard-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.recent-activities h4 {
  margin-bottom: 16px;
  color: #303133;
}
</style>
