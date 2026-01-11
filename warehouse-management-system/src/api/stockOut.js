import request from './request'

/**
 * 获取出库列表
 * @param {Object} params - 查询参数 { page, size, keyword, startTime, endTime }
 */
export function getStockOutList(params) {
  return request({
    url: '/v1/stock-out',
    method: 'get',
    params
  })
}

/**
 * 获取出库详情
 * @param {Number} id - 出库ID
 */
export function getStockOutDetail(id) {
  return request({
    url: `/v1/stock-out/${id}`,
    method: 'get'
  })
}

/**
 * 新增出库
 * @param {Object} data - 出库信息
 */
export function createStockOut(data) {
  return request({
    url: '/v1/stock-out',
    method: 'post',
    data
  })
}

/**
 * 删除出库记录
 * @param {Number} id - 出库ID
 */
export function deleteStockOut(id) {
  return request({
    url: `/v1/stock-out/${id}`,
    method: 'delete'
  })
}

/**
 * 导出出库数据
 * @param {Object} params - 查询参数
 */
export function exportStockOut(params) {
  return request({
    url: '/v1/stock-out/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 生成出库单号
 */
export function generateStockOutNo() {
  return request({
    url: '/v1/stock-out/generate-no',
    method: 'get'
  })
}

/**
 * 检查库存是否充足
 * @param {Object} data - { materialId, warehouseId, quantity }
 */
export function checkStock(data) {
  return request({
    url: '/v1/stock-out/check-stock',
    method: 'post',
    data
  })
}

/**
 * 获取出库统计
 * @param {Object} params - 查询参数 { startDate, endDate }
 */
export function getStockOutStatistics(params) {
  return request({
    url: '/v1/stock-out/statistics',
    method: 'get',
    params
  })
}
