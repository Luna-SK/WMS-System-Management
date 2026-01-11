/**
 * 验证手机号
 * @param {String} phone
 */
export function isValidPhone(phone) {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

/**
 * 验证邮箱
 * @param {String} email
 */
export function isValidEmail(email) {
  const reg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
  return reg.test(email)
}

/**
 * 验证用户名（4-16位字母数字下划线）
 * @param {String} username
 */
export function isValidUsername(username) {
  const reg = /^[a-zA-Z0-9_]{4,16}$/
  return reg.test(username)
}

/**
 * 验证密码强度（至少6位）
 * @param {String} password
 */
export function isValidPassword(password) {
  return password && password.length >= 6
}

/**
 * 验证正整数
 * @param {*} value
 */
export function isPositiveInteger(value) {
  const reg = /^[1-9]\d*$/
  return reg.test(value)
}

/**
 * 验证正数（包括小数）
 * @param {*} value
 */
export function isPositiveNumber(value) {
  const reg = /^[+]?(\d+(\.\d+)?|\.\d+)$/
  return reg.test(value) && parseFloat(value) > 0
}

/**
 * 验证身份证号
 * @param {String} idCard
 */
export function isValidIdCard(idCard) {
  const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
  return reg.test(idCard)
}

/**
 * 表单验证规则 - 必填
 * @param {String} message - 错误提示信息
 */
export const requiredRule = (message = '此项为必填项') => {
  return { required: true, message, trigger: 'blur' }
}

/**
 * 表单验证规则 - 手机号
 */
export const phoneRule = {
  validator: (rule, value, callback) => {
    if (!value) {
      callback()
    } else if (!isValidPhone(value)) {
      callback(new Error('请输入正确的手机号'))
    } else {
      callback()
    }
  },
  trigger: 'blur'
}

/**
 * 表单验证规则 - 邮箱
 */
export const emailRule = {
  validator: (rule, value, callback) => {
    if (!value) {
      callback()
    } else if (!isValidEmail(value)) {
      callback(new Error('请输入正确的邮箱地址'))
    } else {
      callback()
    }
  },
  trigger: 'blur'
}

/**
 * 表单验证规则 - 用户名
 */
export const usernameRule = {
  validator: (rule, value, callback) => {
    if (!value) {
      callback(new Error('请输入用户名'))
    } else if (!isValidUsername(value)) {
      callback(new Error('用户名为4-16位字母、数字或下划线'))
    } else {
      callback()
    }
  },
  trigger: 'blur'
}

/**
 * 表单验证规则 - 密码
 */
export const passwordRule = {
  validator: (rule, value, callback) => {
    if (!value) {
      callback(new Error('请输入密码'))
    } else if (!isValidPassword(value)) {
      callback(new Error('密码至少为6位'))
    } else {
      callback()
    }
  },
  trigger: 'blur'
}

/**
 * 表单验证规则 - 正整数
 * @param {String} message - 错误提示信息
 */
export const positiveIntegerRule = (message = '请输入正整数') => {
  return {
    validator: (rule, value, callback) => {
      if (!value && value !== 0) {
        callback()
      } else if (!isPositiveInteger(value)) {
        callback(new Error(message))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }
}

/**
 * 表单验证规则 - 正数
 * @param {String} message - 错误提示信息
 */
export const positiveNumberRule = (message = '请输入大于0的数字') => {
  return {
    validator: (rule, value, callback) => {
      if (!value && value !== 0) {
        callback()
      } else if (!isPositiveNumber(value)) {
        callback(new Error(message))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }
}
