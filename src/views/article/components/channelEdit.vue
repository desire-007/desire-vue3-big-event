<script setup>
import { ref } from 'vue'
import { addChannel, updateChannel } from '@/api/article'
import { defineEmits } from 'vue'
const emit = defineEmits(['success'])

const dialogVisible = ref(false)

const formModel = ref({
  cate_name: '',
  cate_alias: ''
})

// 配置规则
const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { pattern: /^\S{2,10}$/, message: '分类名称长度必须在2-10之间', trigger: 'blur' }
  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]{3,15}$/, message: '分类别名长度必须在3-15之间', trigger: 'blur' }
  ]
}

const open = (row) => {
  dialogVisible.value = true
  console.log(row)
  formModel.value = row
}

const formRef = ref(null)

const submitClassify = async () => {
  await formRef.value.validate()
  if (formModel.value.id) {
    await updateChannel(formModel.value)
    ElMessage.success('编辑成功')
  } else {
    await addChannel(formModel.value)
    ElMessage.success('添加成功')
  }
  dialogVisible.value = false
  emit('success')
}

defineExpose({
  open
})
</script>

<template>
  <div>
    <el-dialog v-model="dialogVisible" :title="formModel.id ? '编辑分类' : '添加分类'" width="500">
      <el-form
        ref="formRef"
        :model="formModel"
        :rules="rules"
        style="padding-right: 60px"
        label-width="100px"
      >
        <el-form-item prop="cate_name" label="分类名称">
          <el-input
            v-model="formModel.cate_name"
            placeholder="请输入分类名称"
          ></el-input> </el-form-item
        ><el-form-item prop="cate_alias" label="分类别名">
          <el-input v-model="formModel.cate_alias" placeholder="请输入分类别名"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitClassify"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped></style>
