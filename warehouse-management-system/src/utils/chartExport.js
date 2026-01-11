/**
 * 图表导出工具
 */

/**
 * 生成交互式HTML报表
 * @param {Array} chartOptions - 图表配置数组
 * @returns {string} HTML内容
 */
export function generateInteractiveHTML(chartOptions) {
  const now = new Date()
  const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`

  const charts = chartOptions.map((opt, index) => ({
    id: `chart${index + 1}`,
    title: opt.title,
    option: opt.option
  }))

  const chartHTML = charts.map(chart => `
      <div class="chart-card">
        <div class="chart-title">${chart.title}</div>
        <div id="${chart.id}" class="chart-container"></div>
      </div>`).join('')

  const chartInitScript = charts.map(chart => `
    const ${chart.id} = echarts.init(document.getElementById('${chart.id}'));
    ${chart.id}.setOption(${JSON.stringify(chart.option)});`).join('')

  const chartResizeScript = charts.map(chart => `
      ${chart.id}.resize();`).join('')

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>数据统计报表 - ${dateStr}</title>
  <script src="https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js">` + `</script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
      background: #f5f7fa;
      padding: 20px;
    }
    .container {
      max-width: 1600px;
      margin: 0 auto;
    }
    .header {
      background: white;
      padding: 30px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
    h1 {
      color: #303133;
      font-size: 28px;
      margin-bottom: 10px;
    }
    .info {
      color: #909399;
      font-size: 14px;
    }
    .chart-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }
    .chart-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
    .chart-title {
      font-size: 18px;
      font-weight: bold;
      color: #303133;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #409eff;
    }
    .chart-container {
      width: 100%;
      height: 400px;
    }
    .footer {
      background: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      color: #909399;
      font-size: 14px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }
    @media (max-width: 1024px) {
      .chart-grid {
        grid-template-columns: 1fr;
      }
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .chart-card {
        box-shadow: none;
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📊 企业仓库管理系统 - 数据统计报表</h1>
      <div class="info">导出时间：${dateStr} | 本报表支持交互操作：鼠标悬停查看详细数据、点击图例筛选数据</div>
    </div>

    <div class="chart-grid">${chartHTML}
    </div>

    <div class="footer">
      <p>© 2026 企业仓库管理系统 | 本报表由系统自动生成</p>
      <p style="margin-top: 8px; font-size: 12px;">提示：可使用浏览器打印功能（Ctrl+P / Cmd+P）打印本报表</p>
    </div>
  </div>

  <script>
    // 初始化图表${chartInitScript}

    // 响应式调整
    window.addEventListener('resize', () => {${chartResizeScript}
    });

    // 页面加载完成提示
    window.addEventListener('load', () => {
      console.log('数据统计报表已加载完成，所有图表支持交互操作');
    });
  </script>
</body>
</html>`
}

/**
 * 下载HTML文件
 * @param {string} htmlContent - HTML内容
 * @param {string} filename - 文件名
 */
export function downloadHTML(htmlContent, filename) {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
