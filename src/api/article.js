import request from '@/utils/request'
// ArticleChannel 文章分类接口
// 获取分类
export const artChannelsService = () => request.get('/my/cate/list')
// 添加分类
export const addChannel = (data) => request.post('/my/cate/add', data)
// 编辑分类
export const updateChannel = (data) => request.put('/my/cate/info', data)
// 删除分类
export const deleteChannel = (id) => request.delete(`/my/cate/del`, { params: { id } })

// ArticleManage 文章管理接口
// 获取文章列表
export const artListService = (params) => request.get('/my/article/list', { params })
// 新增文章
export const addArticle = (data) => request.post('/my/article/add', data)
// 获取文章详情
export const getArticleDetail = (id) => request.get(`/my/article/info`, { params: { id } })
// 更新文章
export const updateArticle = (data) => request.put('/my/article/info', data)
// 删除文章
export const deleteArticle = (id) => request.delete(`/my/article/info`, { params: { id } })
