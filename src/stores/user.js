import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUserInfo } from '@/api/user'

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref('')
    const setToken = (newToken) => {
      token.value = newToken
    }
    const removeToken = () => {
      token.value = ''
    }
    const userInfo = ref({})
    const reuserInfo = (obj) => {
      userInfo.value = obj
    }
    const setUserInfo = async () => {
      const res = await getUserInfo()
      // console.log(res)
      userInfo.value = res.data.data
    }
    return {
      setUserInfo,
      userInfo,
      reuserInfo,
      token,
      setToken,
      removeToken
    }
  },
  {
    persist: true
  }
)
