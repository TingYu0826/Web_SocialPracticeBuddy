const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export async function api(path, options = {}) {
    // 检查API_BASE是否已设置
    if (!API_BASE) {
        throw new Error('API base URL not configured. Please check your environment variables.')
    }
    
    const url = `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`
    
    try {
        const res = await fetch(url, {
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
            ...options,
        })
        
        if (!res.ok) {
            throw new Error(`HTTP ${res.status} ${res.statusText}`)
        }
        
        const ct = res.headers.get('content-type') || ''
        return ct.includes('application/json') ? res.json() : res.text()
    } catch (error) {
        // 如果是域名解析错误，提供更友好的错误信息
        if (error.message.includes('Failed to fetch')) {
            throw new Error(`无法连接到API服务器 (${url})，请检查网络连接和服务器状态`)
        }
        throw error
    }
}