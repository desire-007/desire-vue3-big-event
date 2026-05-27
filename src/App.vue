<script setup>
import { useUserStore } from './stores/user'

const userStore = useUserStore()
</script>

<template>
  <hr />
  <hr />
  <router-view></router-view>
  <hr />
  <hr />
  <div>我是APP</div>
  <el-button>按钮</el-button>
  <el-input placeholder="请输入"></el-input>
  <el-select placeholder="请选择">
    <el-option label="选项1" value="1"></el-option>
    <el-option label="选项2" value="2"></el-option>
    <el-option label="选项3" value="3"></el-option>
  </el-select>

  <div>当前token: {{ userStore.token }}</div>
  <el-button type="primary" @click="userStore.setToken('123456')"
    >设置token</el-button
  >
  <el-button type="danger" @click="userStore.removeToken">移除token</el-button>
</template>

<style scoped></style>
