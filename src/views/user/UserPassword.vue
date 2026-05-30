<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { updateUserPassword } from '@/api/user'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const router = useRouter()

const formRef = ref(null)

// 表单数据
const form = ref({
  oldPwd: '',
  newPwd: '',
  confirmPwd: ''
})

// 自定义校验：新密码不能和旧密码相同
const checkNewNotSameOld = (rule, value, callback) => {
  if (value === form.value.oldPwd) {
    callback(new Error('新密码不能与旧密码相同'))
  } else {
    callback()
  }
}

// 自定义校验：两次新密码一致
const checkConfirmSameNew = (rule, value, callback) => {
  if (value !== form.value.newPwd) {
    callback(new Error('两次输入的新密码不一致'))
  } else {
    callback()
  }
}

// 校验规则
const rules = reactive({
  oldPwd: [
    { required: true, message: '请输入旧密码', trigger: 'blur' },
    { min: 6, max: 16, message: '密码长度 6-16 位', trigger: 'blur' }
  ],
  newPwd: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 16, message: '密码长度 6-16 位', trigger: 'blur' },
    { validator: checkNewNotSameOld, trigger: 'blur' }
  ],
  confirmPwd: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    { validator: checkConfirmSameNew, trigger: 'blur' }
  ]
})

// 提交
const onSubmit = async () => {
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    // 这里写你的接口请求
    await updateUserPassword(form.value)
    ElMessage.success('密码修改成功！')
    userStore.removeToken()
    router.replace('/login')
  })
}

// 重置
const onReset = () => {
  formRef.value.resetFields()
}
</script>
<template>
  <page-container title="用户密码">
    <div class="pwd-container">
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        style="width: 500px; margin: 0 auto"
      >
        <!-- 旧密码 -->
        <el-form-item label="旧密码" prop="oldPwd">
          <el-input
            v-model="form.oldPwd"
            type="password"
            show-password
            placeholder="请输入旧密码"
          />
        </el-form-item>

        <!-- 新密码 -->
        <el-form-item label="新密码" prop="newPwd">
          <el-input
            v-model="form.newPwd"
            type="password"
            show-password
            placeholder="请输入新密码（6-16位）"
          />
        </el-form-item>

        <!-- 确认密码 -->
        <el-form-item label="确认密码" prop="confirmPwd">
          <el-input
            v-model="form.confirmPwd"
            type="password"
            show-password
            placeholder="请再次输入新密码"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">提交修改</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </page-container>
</template>

<style scoped>
.pwd-container {
  padding: 30px;
}
</style>
