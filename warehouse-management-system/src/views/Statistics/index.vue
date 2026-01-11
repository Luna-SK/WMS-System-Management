<template>
  <div class="app-container">
    <!-- 时间范围选择 -->
    <el-card class="search-form">
      <el-form :inline="true">
        <el-form-item label="统计时间">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            @change="fetchData"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">刷新数据</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="mt-20">
      <!-- 库存分布 -->
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header><span>库存分布</span></template>
          <div ref="stockChartRef" class="chart-container"></div>
        </el-card>
      </el-col>

      <!-- 出入库趋势 -->
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header><span>出入库趋势</span></template>
          <div ref="trendChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="mt-20">
      <!-- TOP10物料 -->
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header><span>TOP10入库物料</span></template>
          <div ref="topInChartRef" class="chart-container"></div>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header><span>TOP10出库物料</span></template>
          <div ref="topOutChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { getStockDistribution, getStockTrend, getTopMaterials } from '@/api/statistics'

const dateRange = ref([])
const stockChartRef = ref(null)
const trendChartRef = ref(null)
const topInChartRef = ref(null)
const topOutChartRef = ref(null)

let stockChart = null
let trendChart = null
let topInChart = null
let topOutChart = null

// 初始化库存分布图
const initStockChart = () => {
  if (!stockChartRef.value) return
  stockChart = echarts.init(stockChartRef.value)
  const option = {
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      name: '库存分布',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 1048, name: '原材料' },
        { value: 735, name: '半成品' },
        { value: 580, name: '成品' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  }
  stockChart.setOption(option)
}

// 初始化趋势图
const initTrendChart = () => {
  if (!trendChartRef.value) return
  trendChart = echarts.init(trendChartRef.value)
  const option = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['入库', '出库'] },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: '入库',
        type: 'line',
        data: [320, 280, 450, 380, 420, 350, 400, 380, 450, 420, 380, 400],
        smooth: true,
        itemStyle: { color: '#67c23a' }
      },
      {
        name: '出库',
        type: 'line',
        data: [180, 220, 190, 280, 250, 200, 230, 260, 210, 240, 220, 250],
        smooth: true,
        itemStyle: { color: '#f56c6c' }
      }
    ]
  }
  trendChart.setOption(option)
}

// 初始化TOP入库图
const initTopInChart = () => {
  if (!topInChartRef.value) return
  topInChart = echarts.init(topInChartRef.value)
  const option = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value' },
    yAxis: {
      type: 'category',
      data: ['螺丝钉M8', '钢板5mm', '不锈钢管', '铝板', '铜线', '塑料件', '橡胶圈', '轴承', '电机', '齿轮']
    },
    series: [{
      type: 'bar',
      data: [500, 450, 400, 380, 350, 320, 300, 280, 260, 240],
      itemStyle: { color: '#409eff' }
    }]
  }
  topInChart.setOption(option)
}

// 初始化TOP出库图
const initTopOutChart = () => {
  if (!topOutChartRef.value) return
  topOutChart = echarts.init(topOutChartRef.value)
  const option = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value' },
    yAxis: {
      type: 'category',
      data: ['螺丝钉M8', '钢板5mm', '不锈钢管', '铝板', '铜线', '塑料件', '橡胶圈', '轴承', '电机', '齿轮']
    },
    series: [{
      type: 'bar',
      data: [280, 260, 240, 220, 200, 180, 160, 140, 120, 100],
      itemStyle: { color: '#e6a23c' }
    }]
  }
  topOutChart.setOption(option)
}

// 获取数据
const fetchData = async () => {
  try {
    // 可以根据 dateRange 调用API获取数据
    // const res = await getStockDistribution()
    // 更新图表数据...
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

// 响应式处理
const handleResize = () => {
  stockChart?.resize()
  trendChart?.resize()
  topInChart?.resize()
  topOutChart?.resize()
}

onMounted(() => {
  initStockChart()
  initTrendChart()
  initTopInChart()
  initTopOutChart()
  fetchData()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  stockChart?.dispose()
  trendChart?.dispose()
  topInChart?.dispose()
  topOutChart?.dispose()
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.chart-container {
  height: 400px;
}
</style>
