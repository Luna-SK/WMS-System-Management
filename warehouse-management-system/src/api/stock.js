import request from './request'

/**
 * 获取库存列表
 * @param {Object} params - 查询参数 { page, size, materialId, warehouseId, keyword }
 */
export function getStockList(params) {
  return request({
    url: '/stocks',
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
    url: `/stocks/${id}`,
    method: 'get'
  })
}

/**
 * 修改库存
 * @param {Number} id - 库存ID
 * @param {Object} data - 库存信息
 */
export function updateStock(id, data) {
  return request({
    url: `/stocks/${id}`,
    method: 'put',
    data
  })
}

/**
 * 获取库存预警列表
 * @param {Object} params - 查询参数
 */
export function getStockWarningList(params) {
  return request({
    url: '/stocks/warning',
    method: 'get',
    params
  })
}

/**
 * 获取库存统计
 */
export function getStockStatistics() {
  return request({
    url: '/stocks/statistics',
    method: 'get'
  })
}

/**
 * 导出库存数据
 * @param {Object} params - 查询参数
 */
export function exportStocks(params) {
  return request({
    url: '/stocks/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
