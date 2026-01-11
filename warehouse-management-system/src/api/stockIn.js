import request from './request'

/**
 * 获取入库单列表
 * @param {Object} params - 查询参数 { page, size, keyword, startDate, endDate, materialId, warehouseId }
 */
export function getStockInList(params) {
  return request({
    url: '/stock-in',
    method: 'get',
    params
  })
}

/**
 * 获取入库单详情
 * @param {Number} id - 入库单ID
 */
export function getStockInDetail(id) {
  return request({
    url: `/stock-in/${id}`,
    method: 'get'
  })
}

/**
 * 创建入库单
 * @param {Object} data - 入库单信息
 */
export function createStockIn(data) {
  return request({
    url: '/stock-in',
    method: 'post',
    data
  })
}

/**
 * 修改入库单
 * @param {Number} id - 入库单ID
 * @param {Object} data - 入库单信息
 */
export function updateStockIn(id, data) {
  return request({
    url: `/stock-in/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除入库单
 * @param {Number} id - 入库单ID
 */
export function deleteStockIn(id) {
  return request({
    url: `/stock-in/${id}`,
    method: 'delete'
  })
}

/**
 * 生成入库单号
 */
export function generateStockInNo() {
  return request({
    url: '/stock-in/generate-no',
    method: 'get'
  })
}

/**
 * 导出入库数据
 * @param {Object} params - 查询参数
 */
export function exportStockIn(params) {
  return request({
    url: '/stock-in/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 获取入库统计
 * @param {Object} params - 查询参数 { startDate, endDate }
 */
export function getStockInStatistics(params) {
  return request({
    url: '/stock-in/statistics',
    method: 'get',
    params
  })
}
