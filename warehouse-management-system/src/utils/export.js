import * as XLSX from 'xlsx'
import { formatDate, formatMoney } from './format'

/**
 * 导出 Excel 文件
 * @param {Array} data - 数据数组
 * @param {Array} columns - 列配置 [{ label: '列名', prop: '字段', formatter: fn }]
 * @param {String} fileName - 文件名
 */
export function exportExcel(data, columns, fileName = 'export') {
  // 构建表头
  const headers = columns.map(col => col.label)

  // 构建数据行
  const rows = data.map(item => {
    return columns.map(col => {
      let value = item[col.prop]
      // 如果有格式化函数，使用格式化函数
      if (col.formatter && typeof col.formatter === 'function') {
        value = col.formatter(value, item)
      }
      return value
    })
  })

  // 合并表头和数据
  const sheetData = [headers, ...rows]

  // 创建工作簿
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.aoa_to_sheet(sheetData)

  // 设置列宽
  const colWidths = columns.map(col => ({
    wch: col.width || 15
  }))
  ws['!cols'] = colWidths

  // 添加工作表到工作簿
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

  // 导出文件
  XLSX.writeFile(wb, `${fileName}_${Date.now()}.xlsx`)
}

/**
 * 物料数据导出
 * @param {Array} data - 物料数据
 */
export function exportMaterialData(data) {
  const columns = [
    { label: '物料编码', prop: 'code', width: 15 },
    { label: '物料名称', prop: 'name', width: 20 },
    { label: '规格型号', prop: 'specification', width: 20 },
    { label: '单位', prop: 'unit', width: 10 },
    { label: '类别', prop: 'category', width: 15 },
    {
      label: '单价（元）',
      prop: 'price',
      width: 12,
      formatter: (value) => formatMoney(value)
    },
    { label: '备注', prop: 'remark', width: 30 }
  ]

  exportExcel(data, columns, '物料信息')
}

/**
 * 库存数据导出
 * @param {Array} data - 库存数据
 */
export function exportStockData(data) {
  const columns = [
    { label: '物料编码', prop: 'materialCode', width: 15 },
    { label: '物料名称', prop: 'materialName', width: 20 },
    { label: '仓库名称', prop: 'warehouseName', width: 20 },
    { label: '当前库存', prop: 'quantity', width: 12 },
    { label: '安全库存下限', prop: 'minStock', width: 15 },
    { label: '安全库存上限', prop: 'maxStock', width: 15 },
    {
      label: '更新时间',
      prop: 'updateTime',
      width: 20,
      formatter: (value) => formatDate(value)
    }
  ]

  exportExcel(data, columns, '库存信息')
}

/**
 * 入库数据导出
 * @param {Array} data - 入库数据
 */
export function exportStockInData(data) {
  const columns = [
    { label: '入库单号', prop: 'inNo', width: 20 },
    { label: '物料名称', prop: 'materialName', width: 20 },
    { label: '仓库名称', prop: 'warehouseName', width: 20 },
    { label: '入库数量', prop: 'quantity', width: 12 },
    {
      label: '入库单价（元）',
      prop: 'price',
      width: 15,
      formatter: (value) => formatMoney(value)
    },
    {
      label: '入库金额（元）',
      prop: 'totalAmount',
      width: 15,
      formatter: (value) => formatMoney(value)
    },
    {
      label: '入库时间',
      prop: 'inTime',
      width: 20,
      formatter: (value) => formatDate(value)
    },
    { label: '操作员', prop: 'operator', width: 12 },
    { label: '备注', prop: 'remark', width: 30 }
  ]

  exportExcel(data, columns, '入库记录')
}

/**
 * 出库数据导出
 * @param {Array} data - 出库数据
 */
export function exportStockOutData(data) {
  const columns = [
    { label: '出库单号', prop: 'outNo', width: 20 },
    { label: '物料名称', prop: 'materialName', width: 20 },
    { label: '仓库名称', prop: 'warehouseName', width: 20 },
    { label: '出库数量', prop: 'quantity', width: 12 },
    {
      label: '出库单价（元）',
      prop: 'price',
      width: 15,
      formatter: (value) => formatMoney(value)
    },
    {
      label: '出库金额（元）',
      prop: 'totalAmount',
      width: 15,
      formatter: (value) => formatMoney(value)
    },
    {
      label: '出库时间',
      prop: 'outTime',
      width: 20,
      formatter: (value) => formatDate(value)
    },
    { label: '操作员', prop: 'operator', width: 12 },
    { label: '备注', prop: 'remark', width: 30 }
  ]

  exportExcel(data, columns, '出库记录')
}

/**
 * 下载 Blob 文件
 * @param {Blob} blob - Blob 对象
 * @param {String} fileName - 文件名
 */
export function downloadBlob(blob, fileName) {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}
