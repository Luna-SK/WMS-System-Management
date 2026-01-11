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
          <el-button :icon="Download" @click="handleExportImage">导出为图片</el-button>
          <el-button :icon="Document" @click="handleExportHTML">导出为HTML</el-button>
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
import { ElMessage } from 'element-plus'
import { Download, Document } from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { getStockDistribution, getStockTrend, getTopMaterials } from '@/api/statistics'
import { generateInteractiveHTML, downloadHTML } from '@/utils/chartExport'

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

// 导出为高清图片
const handleExportImage = () => {
  try {
    const now = new Date()
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`

    const scale = 3
    const chartWidth = 1200
    const chartHeight = 600
    const padding = 60
    const titleHeight = 80

    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    canvas.width = (chartWidth * 2 + padding * 3) * scale
    canvas.height = (chartHeight * 2 + padding * 3 + titleHeight * 2) * scale

    ctx.scale(scale, scale)

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width / scale, canvas.height / scale)

    ctx.fillStyle = '#333333'
    ctx.font = 'bold 32px Arial'
    ctx.textAlign = 'center'

    const charts = [
      { chart: stockChart, title: '库存分布', x: padding, y: padding },
      { chart: trendChart, title: '出入库趋势', x: padding * 2 + chartWidth, y: padding },
      { chart: topInChart, title: 'TOP10入库物料', x: padding, y: padding * 2 + chartHeight + titleHeight },
      { chart: topOutChart, title: 'TOP10出库物料', x: padding * 2 + chartWidth, y: padding * 2 + chartHeight + titleHeight }
    ]

    let loadedCount = 0
    const totalCharts = charts.length

    charts.forEach(({ chart, title, x, y }) => {
      if (!chart) return

      ctx.fillText(title, x + chartWidth / 2, y + 45)

      const chartUrl = chart.getDataURL({
        type: 'png',
        pixelRatio: 4,
        backgroundColor: '#fff'
      })

      const img = new Image()
      img.src = chartUrl

      img.onload = () => {
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, x, y + titleHeight, chartWidth, chartHeight)

        loadedCount++

        if (loadedCount === totalCharts) {
          const finalUrl = canvas.toDataURL('image/png', 1.0)
          const link = document.createElement('a')
          link.href = finalUrl
          link.download = `数据统计报表-${dateStr}.png`
          link.click()
          ElMessage.success('图片导出成功')
        }
      }
    })
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('图片导出失败')
  }
}

// 导出为HTML
const handleExportHTML = () => {
  try {
    const now = new Date()
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`

    const chartOptions = [
      { title: '库存分布', option: stockChart.getOption() },
      { title: '出入库趋势', option: trendChart.getOption() },
      { title: 'TOP10入库物料', option: topInChart.getOption() },
      { title: 'TOP10出库物料', option: topOutChart.getOption() }
    ]

    const htmlContent = generateInteractiveHTML(chartOptions)
    const filename = `数据统计报表-${dateStr}.html`

    downloadHTML(htmlContent, filename)
    ElMessage.success('HTML报表导出成功，双击文件即可在浏览器中打开')
  } catch (error) {
    console.error('HTML导出失败:', error)
    ElMessage.error('HTML导出失败')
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
