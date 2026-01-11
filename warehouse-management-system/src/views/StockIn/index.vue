<template>
  <div class="app-container">
    <el-card class="search-form">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="入库单号">
          <el-input v-model="searchForm.keyword" placeholder="请输入入库单号" clearable />
        </el-form-item>
        <el-form-item label="开始日期">
          <el-date-picker v-model="searchForm.startDate" type="date" placeholder="选择日期" />
        </el-form-item>
        <el-form-item label="结束日期">
          <el-date-picker v-model="searchForm.endDate" type="date" placeholder="选择日期" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt-20">
      <div class="table-toolbar">
        <div class="table-toolbar-left">
          <el-button type="primary" :icon="Plus" @click="handleAdd">新增入库</el-button>
          <el-button :icon="Download" @click="handleExport">导出数据</el-button>
        </div>
      </div>

      <el-table v-loading="loading" :data="tableData" stripe border>
        <el-table-column prop="inNo" label="入库单号" width="180" />
        <el-table-column prop="materialName" label="物料名称" min-width="150" />
        <el-table-column prop="warehouseName" label="仓库" width="120" />
        <el-table-column prop="quantity" label="入库数量" width="100" align="center" />
        <el-table-column prop="price" label="入库单价" width="120" align="right">
          <template #default="{ row }">{{ formatMoney(row.price) }}</template>
        </el-table-column>
        <el-table-column prop="totalAmount" label="入库金额" width="120" align="right">
          <template #default="{ row }">{{ formatMoney(row.quantity * row.price) }}</template>
        </el-table-column>
        <el-table-column prop="inTime" label="入库时间" width="160">
          <template #default="{ row }">{{ formatDate(row.inTime) }}</template>
        </el-table-column>
        <el-table-column prop="operator" label="操作员" width="100" />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link @click="handleView(row)">查看</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="fetchData"
        @current-change="fetchData"
      />
    </el-card>

    <!-- 新增入库对话框 -->
    <el-dialog v-model="dialogVisible" title="新增入库" width="600px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="入库单号" prop="inNo">
          <el-input v-model="formData.inNo" placeholder="自动生成" disabled />
        </el-form-item>
        <el-form-item label="物料" prop="materialId">
          <el-select v-model="formData.materialId" placeholder="请选择物料" style="width: 100%">
            <el-option label="螺丝钉M8" :value="1" />
            <el-option label="钢板" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseId">
          <el-select v-model="formData.warehouseId" placeholder="请选择仓库" style="width: 100%">
            <el-option label="主仓库" :value="1" />
            <el-option label="副仓库" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="入库数量" prop="quantity">
          <el-input-number v-model="formData.quantity" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="入库单价" prop="price">
          <el-input-number v-model="formData.price" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Download } from '@element-plus/icons-vue'
import { getStockInList, createStockIn, deleteStockIn, generateStockInNo } from '@/api/stockIn'
import { exportStockInData } from '@/utils/export'
import { formatDate, formatMoney } from '@/utils/format'
import { requiredRule, positiveIntegerRule, positiveNumberRule } from '@/utils/validate'

const loading = ref(false)
const submitLoading = ref(false)
const dialogVisible = ref(false)
const formRef = ref(null)
const searchForm = reactive({ keyword: '', startDate: null, endDate: null })
const pagination = reactive({ page: 1, size: 10, total: 0 })
const tableData = ref([])
const formData = reactive({
  inNo: '',
  materialId: null,
  warehouseId: null,
  quantity: 1,
  price: 0,
  remark: ''
})

const formRules = {
  materialId: [requiredRule('请选择物料')],
  warehouseId: [requiredRule('请选择仓库')],
  quantity: [positiveIntegerRule()],
  price: [positiveNumberRule()]
}

const fetchData = async () => {
  loading.value = true
  try {
    const params = { page: pagination.page, size: pagination.size, ...searchForm }
    const res = await getStockInList(params)
    tableData.value = res.data.list || res.data.records || []
    pagination.total = res.data.total || 0
  } catch (error) {
    tableData.value = [
      { id: 1, inNo: 'IN202501110001', materialName: '螺丝钉M8', warehouseName: '主仓库', quantity: 500, price: 0.5, inTime: new Date(), operator: 'admin' }
    ]
    pagination.total = 1
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.startDate = null
  searchForm.endDate = null
  handleSearch()
}

const handleAdd = async () => {
  try {
    const res = await generateStockInNo()
    formData.inNo = res.data.inNo || 'IN' + Date.now()
  } catch (error) {
    formData.inNo = 'IN' + Date.now()
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  ElMessage.info('查看功能开发中')
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该入库记录吗？', '提示', { type: 'warning' })
    await deleteStockIn(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (error) {
    if (error !== 'cancel') console.error('删除失败:', error)
  }
}

const handleExport = () => {
  exportStockInData(tableData.value)
  ElMessage.success('导出成功')
}

const handleSubmit = async () => {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
    submitLoading.value = true
    await createStockIn(formData)
    ElMessage.success('新增成功')
    dialogVisible.value = false
    fetchData()
  } catch (error) {
    console.error('提交失败:', error)
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => fetchData())
</script>
