<script setup>
import { useUserStore } from '@/stores/user'
import { ref } from 'vue'
import { updateUserInfo } from '@/api/user'
const {
  userInfo: { username, nickname, email, id },
  setUserInfo
} = useUserStore()

const newUserInfo = ref({ username, nickname, email, id })

const rules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    {
      pattern: /^\S{2,10}$/,
      message: '昵称必须是2-10位的非空字符串',
      trigger: 'blur'
    }
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ]
}

// 提交修改
const submitForm = async () => {
  await updateUserInfo(newUserInfo.value)
  ElMessage.success('修改成功')
  setUserInfo()
}
</script>

<template>
  <page-container title="基本资料">
    <el-row>
      <el-col :span="20">
        <el-form :model="newUserInfo" :rules="rules" ref="formRef" label-width="100px" size="large">
          <el-form-item label="登录名称">
            <div class="div">
              <el-input v-model="newUserInfo.username" disabled></el-input>
            </div>
          </el-form-item>
          <el-form-item label="用户昵称" prop="nickname">
            <div class="div">
              <el-input v-model="newUserInfo.nickname"></el-input>
            </div>
          </el-form-item>
          <el-form-item label="用户邮箱" prop="email">
            <div class="div">
              <el-input v-model="newUserInfo.email"></el-input>
            </div>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm">提交修改</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </page-container>
</template>

<style lang="scss" scoped>
.div {
  width: 100%;
}
</style>
