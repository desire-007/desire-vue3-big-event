import request from '@/utils/request'

export const usetEnrollVerify = (username, password, repassword) => {
  return request.post('/api/reg', {
    username,
    password,
    repassword
  })
}

export const usetLoginVerify = (username, password) => {
  return request.post('/api/login', {
    username,
    password
  })
}

export const getUserInfo = () => {
  return request.get('/my/userinfo')
}

// 更新用户信息
export const updateUserInfo = (obj) => request.put('/my/userinfo', obj)
// 更新用户头像
export const updateUserAvatar = (avatar) => request.patch('/my/update/avatar', avatar)
// 更新用户密码
export const updateUserPassword = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })
