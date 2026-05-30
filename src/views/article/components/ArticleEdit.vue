<script setup>
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { Plus } from '@element-plus/icons-vue'
import { addArticle, getArticleDetail, updateArticle } from '@/api/article'
import axios from 'axios'
import { baseURL } from '@/utils/request.js'
import { ref } from 'vue'
import ChannelSelect from './channelSelect.vue'
const drawerVisible = ref(false)

const defaultForm = ref({
  title: '',
  cate_id: '',
  content: '',
  cover_img: '',
  state: ''
})

const formModel = ref({
  ...defaultForm.value
})

// 临时api，图片预览地址
const imgUrl = ref('')

const onUploadFile = (file) => {
  imgUrl.value = URL.createObjectURL(file.raw)
  console.log(file)
  formModel.value.cover_img = file.raw
}

const editorRef = ref(null)
const emit = defineEmits(['success'])
// 提交表单
const onSubmit = async (state) => {
  formModel.value.state = state
  // console.log('提交表单', formModel.value)
  const fd = new FormData()
  for (const key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  if (!formModel.value.id) {
    // 添加文章
    await addArticle(fd)
    emit('success', 'add')
    drawerVisible.value = false
  } else {
    // 编辑文章
    await updateArticle(fd)
    emit('success', 'edit')
    drawerVisible.value = false
  }
}

const open = async (row) => {
  drawerVisible.value = true
  if (!row.id) {
    formModel.value = { ...defaultForm.value }
    imgUrl.value = ''
    editorRef.value.setHTML('')
  } else {
    const res = await getArticleDetail(row.id)
    // 编辑文章时，需要将文章详情赋值给 formModel.value
    // 这里面就附带了文章的 id
    formModel.value = res.data.data
    console.log(formModel.value)
    imgUrl.value = baseURL + formModel.value.cover_img
    // 提交给后台，需要的是 file 格式的，将网络图片，转成 file 格式
    // 网络图片转成 file 对象, 需要转换一下
    formModel.value.cover_img = await imageUrlToFile(imgUrl.value, formModel.value.cover_img)
  }
}

async function imageUrlToFile(url, fileName) {
  try {
    // 第一步：使用axios获取网络图片数据
    const response = await axios.get(url, { responseType: 'arraybuffer' })
    const imageData = response.data

    // 第二步：将图片数据转换为Blob对象
    const blob = new Blob([imageData], { type: response.headers['content-type'] })

    // 第三步：创建一个新的File对象
    const file = new File([blob], fileName, { type: blob.type })

    return file
  } catch (error) {
    console.error('将图片转换为File对象时发生错误:', error)
    throw error
  }
}
defineExpose({
  open
})
</script>

<template>
  <el-drawer :title="formModel.id ? '编辑文章' : '添加文章'" v-model="drawerVisible" size="50%">
    <!-- 文章编辑表单 -->
    <el-form :model="formModel">
      <el-form-item label="文章标题:">
        <el-input v-model="formModel.title" placeholder="请输入文章标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类:">
        <channel-select v-model="formModel.cate_id" width="100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面:">
        <el-upload
          class="avatar-uploader"
          :auto-upload="false"
          :show-file-list="false"
          :on-change="onUploadFile"
        >
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容:">
        <div class="editor">
          <quill-editor
            ref="editorRef"
            v-model:content="formModel.content"
            theme="snow"
            contentType="html"
          ></quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <div class="button">
          <el-button type="primary" @click="onSubmit('已发布')"> 提交 </el-button>
          <el-button type="info" @click="onSubmit('草稿')"> 保存草稿</el-button>
        </div>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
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
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
.button {
  width: 100%;
  height: 100%;
  display: flex;
  padding-left: 74px;
}
</style>
