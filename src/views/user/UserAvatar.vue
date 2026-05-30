<script setup>
import { ref } from 'vue'
import { Plus, Upload } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { updateUserAvatar } from '@/api/user'

const uploadRef = ref(null)
const userStore = useUserStore()
const imgUrl = ref(userStore.userInfo.user_pic)
// 上传图片
const onUploadFile = (file) => {
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
  }
}
const submitAvatar = async () => {
  await updateUserAvatar({ avatar: imgUrl.value })
  await userStore.setUserInfo()
  ElMessage.success('头像更新成功')
}
</script>

<template>
  <page-container title="用户头像">
    <el-upload
      class="avatar-uploader"
      :auto-upload="false"
      :show-file-list="false"
      :on-change="onUploadFile"
      ref="uploadRef"
    >
      <img v-if="imgUrl" :src="imgUrl" class="avatar" />
      <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
    </el-upload>
    <br />
    <div style="margin-left: 30px">
      <el-button @click="uploadRef.$el.querySelector('input').click()" type="primary" :icon="Plus"
        >选择图片</el-button
      >
      <el-button type="success" :icon="Upload" @click="submitAvatar">提交修改</el-button>
    </div>
  </page-container>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 278px;
      height: 278px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 278px;
      height: 278px;
      text-align: center;
    }
  }
}
</style>
