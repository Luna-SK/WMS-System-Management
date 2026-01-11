<template>
  <div class="app-container">
    <el-card class="search-form">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="物料名称">
          <el-input v-model="searchForm.keyword" placeholder="请输入物料名称" clearable />
        </el-form-item>
        <el-form-item label="仓库">
          <el-select v-model="searchForm.warehouseId" placeholder="请选择仓库" clearable style="width: 150px">
            <el-option label="主仓库" :value="1" />
            <el-option label="副仓库" :value="2" />
          </el-select>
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
          <el-button :icon="Download" @click="handleExport">导出数据</el-button>
        </div>
      </div>

      <el-table v-loading="loading" :data="tableData" stripe border>
        <el-table-column prop="materialName" label="物料名称" min-width="150" />
        <el-table-column prop="materialCode" label="物料编码" width="150" />
        <el-table-column prop="warehouseName" label="仓库" width="120" />
        <el-table-column prop="quantity" label="当前库存" width="100" align="center" />
        <el-table-column prop="minStock" label="最低库存" width="100" align="center" />
        <el-table-column prop="maxStock" label="最高库存" width="100" align="center" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.quantity < row.minStock" type="danger">低库存</el-tag>
            <el-tag v-else-if="row.quantity > row.maxStock" type="warning">超库存</el-tag>
            <el-tag v-else type="success">正常</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="160">
          <template #default="{ row }">
            {{ formatDate(row.updateTime) }}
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
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, Refresh, Download } from '@element-plus/icons-vue'
import { getStockList } from '@/api/stock'
import { exportStockData } from '@/utils/export'
import { formatDate } from '@/utils/format'

const loading = ref(false)
const searchForm = reactive({ keyword: '', warehouseId: null })
const pagination = reactive({ page: 1, size: 10, total: 0 })
const tableData = ref([])

const fetchData = async () => {
  loading.value = true
  try {
    const params = { page: pagination.page, size: pagination.size, ...searchForm }
    const res = await getStockList(params)
    tableData.value = res.data.list || res.data.records || []
    pagination.total = res.data.total || 0
  } catch (error) {
    // 模拟数据
    tableData.value = [
      { id: 1, materialName: '螺丝钉M8', materialCode: 'M001', warehouseName: '主仓库', quantity: 50, minStock: 100, maxStock: 1000, updateTime: new Date() },
      { id: 2, materialName: '钢板', materialCode: 'M002', warehouseName: '主仓库', quantity: 500, minStock: 50, maxStock: 1000, updateTime: new Date() }
    ]
    pagination.total = 2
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
  searchForm.warehouseId = null
  handleSearch()
}

const handleExport = () => {
  exportStockData(tableData.value)
  ElMessage.success('导出成功')
}

onMounted(() => fetchData())
</script>
