<script setup>
import { ref } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelSelect from '@/views/article/components/channelSelect.vue'
import ArticleEdit from '@/views/article/components/ArticleEdit.vue'
import { artListService, deleteArticle } from '@/api/article'
import { formatTime } from '@/utils/format'

const loading = ref(false)
const articleList = ref([
  // {
  //   Id: 5961,
  //   title: '新的文章啊',
  //   pub_date: '2022-07-10 14:53:52.604',
  //   state: '已发布',
  //   cate_name: '体育'
  // },
  // {
  //   Id: 5962,
  //   title: '新的文章啊',
  //   pub_date: '2022-07-10 14:54:30.904',
  //   state: '草稿',
  //   cate_name: '体育'
  // }
])
const total = ref(0)
const params = ref({
  cate_id: '',
  state: '',
  pagenum: 1,
  pagesize: 5
})
// 文章管理列表接口
const getArticleList = async () => {
  loading.value = true
  const res = await artListService(params.value)
  articleList.value = res.data.data
  console.log('请求参数', params.value)
  total.value = res.data.total
  loading.value = false
}

getArticleList()

// 分页
const onSizeChange = (val) => {
  params.value.pagesize = val
  params.value.pagenum = 1
  getArticleList()
}
const onCurrentChange = (val) => {
  params.value.pagenum = val
  getArticleList()
}

// 搜索文章
const onSearch = () => {
  params.value.pagenum = 1
  getArticleList()
}
// 重置搜索
const onReset = () => {
  params.value.cateId = ''
  params.value.state = ''
  params.value.pagenum = 1
  getArticleList()
}

const articleEditOpen = ref(null)

// 添加文章
const addArticle = () => {
  articleEditOpen.value.open({})
}
// 编辑文章
const onEdit = async (row) => {
  articleEditOpen.value.open(row)
  // getArticleList()
}
// const dialogVisible = ref(false)
// 删除文章
// const onDelete = (row) => {
//   console.log(row)
//   dialogVisible.value = true
// }
// 删除文章接口
const onDelete = async (row) => {
  ElMessageBox.confirm('确认删除文章 ' + row.title + ' 吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      await deleteArticle(row.id)
      getArticleList()
    })
    .catch(() => {
      // 取消删除操作
      ElMessage({
        message: '已取消删除',
        type: 'info'
      })
    })
}

const onSuccess = (type) => {
  if (type === 'add') {
    params.value.pagenum = Math.ceil((total.value + 1) / params.value.pagesize)
    getArticleList()
  } else if (type === 'edit') {
    getArticleList()
  }
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" @click="addArticle"> 添加文章 </el-button>
    </template>

    <!-- 文章管理header -->
    <el-form inline>
      <el-form-item label="文章分类:">
        <channel-select v-model="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="文章状态:">
        <el-select style="width: 200px" v-model="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSearch"> 搜索 </el-button>
        <el-button @click="onReset"> 重置 </el-button>
      </el-form-item>
    </el-form>

    <!-- 文章管理table -->
    <el-table :data="articleList" style="height: 300px" v-loading="loading">
      <el-table-column align="center" prop="title" label="文章标题" width="120">
        <template #default="scope">
          <el-link type="primary" underline="never">{{ scope.row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column align="center" prop="cate_name" label="文章分类"></el-table-column>
      <el-table-column align="center" prop="pub_date" label="发布时间" width="280">
        <template #default="scope">
          {{ formatTime(scope.row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column align="center" prop="state" label="文章状态"></el-table-column>
      <el-table-column align="center" label="操作" width="120">
        <template #default="scope">
          <el-button
            type="primary"
            circle
            plain
            :icon="Edit"
            @click="onEdit(scope.row)"
          ></el-button>
          <el-button
            type="danger"
            circle
            plain
            :icon="Delete"
            @click="onDelete(scope.row)"
          ></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="这个人很懒,什么都没留下" />
      </template>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      style="margin-top: 20px; justify-content: end"
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :background="true"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
    />

    <!-- 抽屉 - 添加文章 -->
    <article-edit ref="articleEditOpen" @success="onSuccess"></article-edit>
  </page-container>
</template>
