import request from './request'

/**
 * 获取入库列表
 * @param {Object} params - 查询参数 { page, size, keyword, startTime, endTime }
 */
export function getStockInList(params) {
  return request({
    url: '/v1/stock-in',
    method: 'get',
    params
  })
}

/**
 * 获取入库详情
 * @param {Number} id - 入库ID
 */
export function getStockInDetail(id) {
  return request({
    url: `/v1/stock-in/${id}`,
    method: 'get'
  })
}

/**
 * 新增入库
 * @param {Object} data - 入库信息
 */
export function createStockIn(data) {
  return request({
    url: '/v1/stock-in',
    method: 'post',
    data
  })
}

/**
 * 删除入库记录
 * @param {Number} id - 入库ID
 */
export function deleteStockIn(id) {
  return request({
    url: `/v1/stock-in/${id}`,
    method: 'delete'
  })
}

/**
 * 导出入库数据
 * @param {Object} params - 查询参数
 */
export function exportStockIn(params) {
  return request({
    url: '/v1/stock-in/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * 生成入库单号
 */
export function generateStockInNo() {
  return request({
    url: '/v1/stock-in/generate-no',
    method: 'get'
  })
}

/**
 * 获取入库统计
 * @param {Object} params - 查询参数 { startDate, endDate }
 */
export function getStockInStatistics(params) {
  return request({
    url: '/v1/stock-in/statistics',
    method: 'get',
    params
  })
}
