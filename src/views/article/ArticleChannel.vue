<script setup>
import { artChannelsService, deleteChannel } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import { ref } from 'vue'
import channelEdit from '@/views/article/components/channelEdit.vue'

const channelList = ref([])
const loading = ref(false)
const getChannelList = async () => {
  loading.value = true
  const res = await artChannelsService()
  channelList.value = res.data.data
  loading.value = false
  // console.log(channelList.value)
}
getChannelList()

const handleEdit = (index, row) => {
  Dialog.value.open(row)
}

const handleDelete = async (row) => {
  console.log(row)
  await ElMessageBox.confirm('您确定要删除该分类吗？', '温馨提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      await deleteChannel(row.id)
      ElMessage.success('删除成功')
      getChannelList()
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}

const Dialog = ref(null)
const addChannel = () => {
  Dialog.value.open({})
}

// 刷新列表数据
const onSuccess = () => {
  getChannelList()
}
</script>
<template>
  <page-container title="频道管理">
    <template #extra>
      <el-button type="primary" @click="addChannel"> 添加分类 </el-button>
    </template>
    <el-table v-loading="loading" :data="channelList">
      <el-table-column align="center" label="序号" type="index" width="100"></el-table-column>
      <el-table-column align="center" label="分类名称" prop="cate_name"></el-table-column>
      <el-table-column align="center" label="分类别名" prop="cate_alias"></el-table-column>
      <el-table-column align="center" label="操作" prop="id" width="100">
        <template #default="scope">
          <el-button
            size="small"
            circle
            type="primary"
            :icon="Edit"
            plain
            @click="handleEdit(scope.$index, scope.row)"
          >
          </el-button>
          <el-button
            size="small"
            circle
            type="danger"
            :icon="Delete"
            plain
            @click="handleDelete(scope.row)"
          >
          </el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="这个人很懒,什么都没留下" />
      </template>
    </el-table>

    <channel-edit ref="Dialog" @success="onSuccess"></channel-edit>
  </page-container>
</template>

<style scoped></style>
