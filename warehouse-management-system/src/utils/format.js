import dayjs from 'dayjs'

/**
 * 格式化日期时间
 * @param {String|Date} date - 日期
 * @param {String} format - 格式化模板
 */
export function formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!date) return ''
  return dayjs(date).format(format)
}

/**
 * 格式化日期（不含时间）
 * @param {String|Date} date - 日期
 */
export function formatDateOnly(date) {
  return formatDate(date, 'YYYY-MM-DD')
}

/**
 * 格式化时间（不含日期）
 * @param {String|Date} date - 日期
 */
export function formatTimeOnly(date) {
  return formatDate(date, 'HH:mm:ss')
}

/**
 * 格式化金额（保留2位小数）
 * @param {Number} amount - 金额
 */
export function formatMoney(amount) {
  if (amount === null || amount === undefined) return '0.00'
  return parseFloat(amount).toFixed(2)
}

/**
 * 格式化金额（带千分位）
 * @param {Number} amount - 金额
 */
export function formatMoneyWithComma(amount) {
  if (amount === null || amount === undefined) return '0.00'
  const parts = parseFloat(amount).toFixed(2).split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

/**
 * 格式化数字（千分位）
 * @param {Number} num - 数字
 */
export function formatNumber(num) {
  if (num === null || num === undefined) return '0'
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 格式化百分比
 * @param {Number} value - 数值
 * @param {Number} fixed - 小数位数
 */
export function formatPercent(value, fixed = 2) {
  if (value === null || value === undefined) return '0%'
  return (parseFloat(value) * 100).toFixed(fixed) + '%'
}

/**
 * 格式化文件大小
 * @param {Number} bytes - 字节数
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i]
}

/**
 * 截取字符串
 * @param {String} str - 字符串
 * @param {Number} len - 长度
 */
export function truncate(str, len = 50) {
  if (!str) return ''
  if (str.length <= len) return str
  return str.substring(0, len) + '...'
}

/**
 * 手机号脱敏
 * @param {String} phone - 手机号
 */
export function maskPhone(phone) {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 身份证脱敏
 * @param {String} idCard - 身份证号
 */
export function maskIdCard(idCard) {
  if (!idCard) return ''
  return idCard.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2')
}

/**
 * 相对时间（多久之前）
 * @param {String|Date} date - 日期
 */
export function formatRelativeTime(date) {
  if (!date) return ''
  const now = dayjs()
  const target = dayjs(date)
  const diff = now.diff(target, 'second')

  if (diff < 60) return '刚刚'
  if (diff < 3600) return Math.floor(diff / 60) + '分钟前'
  if (diff < 86400) return Math.floor(diff / 3600) + '小时前'
  if (diff < 604800) return Math.floor(diff / 86400) + '天前'
  if (diff < 2592000) return Math.floor(diff / 604800) + '周前'
  if (diff < 31536000) return Math.floor(diff / 2592000) + '月前'
  return Math.floor(diff / 31536000) + '年前'
}
