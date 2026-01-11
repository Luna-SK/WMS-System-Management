import request from './request'

/**
 * 获取仓库列表
 * @param {Object} params - 查询参数 { page, size, keyword }
 */
export function getWarehouseList(params) {
  return request({
    url: '/v1/warehouses',
    method: 'get',
    params
  })
}

/**
 * 获取仓库详情
 * @param {Number} id - 仓库ID
 */
export function getWarehouseDetail(id) {
  return request({
    url: `/v1/warehouses/${id}`,
    method: 'get'
  })
}

/**
 * 新增仓库
 * @param {Object} data - 仓库信息
 */
export function createWarehouse(data) {
  return request({
    url: '/v1/warehouses',
    method: 'post',
    data
  })
}

/**
 * 修改仓库
 * @param {Number} id - 仓库ID
 * @param {Object} data - 仓库信息
 */
export function updateWarehouse(id, data) {
  return request({
    url: `/v1/warehouses/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除仓库
 * @param {Number} id - 仓库ID
 */
export function deleteWarehouse(id) {
  return request({
    url: `/v1/warehouses/${id}`,
    method: 'delete'
  })
}

/**
 * 获取所有仓库（不分页）
 */
export function getAllWarehouses() {
  return request({
    url: '/v1/warehouses/all',
    method: 'get'
  })
}
