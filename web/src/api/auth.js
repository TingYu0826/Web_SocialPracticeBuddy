// web/src/api/auth.js
export async function loginApi({ account, password }) {
    // 隨便帳密都會成功（之後再改成打後端）
    return {
        id: 'user-123',
        nickname: '阿瑜',
        avatarUrl: '',
        streakDays: 2,
        todayStatus: 'none',
    }
}
