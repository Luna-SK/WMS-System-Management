import request from './request'

/**
 * 获取库存列表
 * @param {Object} params - 查询参数 { page, size, keyword, warehouseId }
 */
export function getStockList(params) {
  return request({
    url: '/v1/stocks',
    method: 'get',
    params
  })
}

/**
 * 获取库存详情
 * @param {Number} id - 库存ID
 */
export function getStockDetail(id) {
  return request({
    url: `/v1/stocks/${id}`,
    method: 'get'
  })
}

/**
 * 导出库存数据
 * @param {Object} params - 查询参数
 */
export function exportStocks(params) {
  return request({
    url: '/v1/stocks/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 获取库存预警列表
 * @param {Object} params - 查询参数
 */
export function getStockWarningList(params) {
  return request({
    url: '/v1/stocks/warning',
    method: 'get',
    params
  })
}

/**
 * 获取库存统计
 */
export function getStockStatistics() {
  return request({
    url: '/v1/stocks/statistics',
    method: 'get'
  })
}
