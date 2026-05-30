<script setup>
import { ref } from 'vue'
const channelList = ref([])

import { artChannelsService } from '@/api/article'
const getChannelList = async () => {
  const res = await artChannelsService()
  channelList.value = res.data.data
}
getChannelList()

defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  width: {
    type: String,
    default: '200px'
  }
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <el-select
    :style="{ width }"
    :modelValue="modelValue"
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <el-option
      v-for="item in channelList"
      :key="item.id"
      :label="item.cate_name"
      :value="item.id"
    ></el-option>
  </el-select>
</template>

<style scoped></style>
