import request from './request'

/**
 * 获取物料列表
 * @param {Object} params - 查询参数 { page, size, keyword, category }
 */
export function getMaterialList(params) {
  return request({
    url: '/v1/materials',
    method: 'get',
    params
  })
}

/**
 * 获取物料详情
 * @param {Number} id - 物料ID
 */
export function getMaterialDetail(id) {
  return request({
    url: `/v1/materials/${id}`,
    method: 'get'
  })
}

/**
 * 新增物料
 * @param {Object} data - 物料信息
 */
export function createMaterial(data) {
  return request({
    url: '/v1/materials',
    method: 'post',
    data
  })
}

/**
 * 修改物料
 * @param {Number} id - 物料ID
 * @param {Object} data - 物料信息
 */
export function updateMaterial(id, data) {
  return request({
    url: `/v1/materials/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除物料
 * @param {Number} id - 物料ID
 */
export function deleteMaterial(id) {
  return request({
    url: `/v1/materials/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除物料
 * @param {Array} ids - 物料ID数组
 */
export function batchDeleteMaterial(ids) {
  return request({
    url: '/v1/materials/batch',
    method: 'delete',
    data: { ids }
  })
}

/**
 * 导出物料数据
 * @param {Object} params - 查询参数
 */
export function exportMaterials(params) {
  return request({
    url: '/v1/materials/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
