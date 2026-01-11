import request from './request'

/**
 * 获取首页统计数据
 */
export function getDashboardStatistics() {
  return request({
    url: '/statistics/dashboard',
    method: 'get'
  })
}

/**
 * 获取库存分布统计
 */
export function getStockDistribution() {
  return request({
    url: '/statistics/stock-distribution',
    method: 'get'
  })
}

/**
 * 获取出入库趋势
 * @param {Object} params - 查询参数 { startDate, endDate, type }
 */
export function getStockTrend(params) {
  return request({
    url: '/statistics/stock-trend',
    method: 'get',
    params
  })
}

/**
 * 获取TOP物料统计
 * @param {Object} params - 查询参数 { type: 'in' | 'out', limit }
 */
export function getTopMaterials(params) {
  return request({
    url: '/statistics/top-materials',
    method: 'get',
    params
  })
}

/**
 * 获取仓库利用率
 */
export function getWarehouseUtilization() {
  return request({
    url: '/statistics/warehouse-utilization',
    method: 'get'
  })
}

/**
 * 获取物料周转率
 * @param {Object} params - 查询参数 { startDate, endDate }
 */
export function getMaterialTurnover(params) {
  return request({
    url: '/statistics/material-turnover',
    method: 'get',
    params
  })
}
