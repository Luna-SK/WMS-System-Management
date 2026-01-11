import request from './request'

/**
 * 获取出库单列表
 * @param {Object} params - 查询参数 { page, size, keyword, startDate, endDate, materialId, warehouseId }
 */
export function getStockOutList(params) {
  return request({
    url: '/stock-out',
    method: 'get',
    params
  })
}

/**
 * 获取出库单详情
 * @param {Number} id - 出库单ID
 */
export function getStockOutDetail(id) {
  return request({
    url: `/stock-out/${id}`,
    method: 'get'
  })
}

/**
 * 创建出库单
 * @param {Object} data - 出库单信息
 */
export function createStockOut(data) {
  return request({
    url: '/stock-out',
    method: 'post',
    data
  })
}

/**
 * 修改出库单
 * @param {Number} id - 出库单ID
 * @param {Object} data - 出库单信息
 */
export function updateStockOut(id, data) {
  return request({
    url: `/stock-out/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除出库单
 * @param {Number} id - 出库单ID
 */
export function deleteStockOut(id) {
  return request({
    url: `/stock-out/${id}`,
    method: 'delete'
  })
}

/**
 * 生成出库单号
 */
export function generateStockOutNo() {
  return request({
    url: '/stock-out/generate-no',
    method: 'get'
  })
}

/**
 * 检查库存是否充足
 * @param {Object} data - { materialId, warehouseId, quantity }
 */
export function checkStock(data) {
  return request({
    url: '/stock-out/check-stock',
    method: 'post',
    data
  })
}

/**
 * 导出出库数据
 * @param {Object} params - 查询参数
 */
export function exportStockOut(params) {
  return request({
    url: '/stock-out/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 获取出库统计
 * @param {Object} params - 查询参数 { startDate, endDate }
 */
export function getStockOutStatistics(params) {
  return request({
    url: '/stock-out/statistics',
    method: 'get',
    params
  })
}
