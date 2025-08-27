<template>
  <div class="login-container">
    <div class="login-box">
      <h2>登入</h2>
      <form @submit.prevent="login">
        <div class="input-group">
          <label for="username">帳號</label>
          <input id="username" v-model="username" type="text" placeholder="輸入帳號" required />
        </div>
        <div class="input-group">
          <label for="password">密碼</label>
          <input id="password" v-model="password" type="password" placeholder="輸入密碼" required />
        </div>
        <button type="submit" class="login-btn">登入</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()
const username = ref('')
const password = ref('')

const login = () => {
  // 简单的登录逻辑 - 在实际应用中应该调用API进行验证
  if (username.value && password.value) {
    // 设置用户信息到Pinia store
    user.setUserFromLogin({
      id: Date.now(), // 使用时间戳作为简单ID
      nickname: username.value,
      email: `${username.value}@example.com`,
      avatarUrl: '/images/default-avatar.jpg', // 使用本地图片路径
      streakDays: 0,
      todayStatus: 'none'
    })
    
    // 获取重定向URL或默认跳转到首页
    const redirect = router.currentRoute.value.query.redirect || '/'
    router.push(redirect)
  } else {
    alert('請輸入帳號和密碼')
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  overflow: hidden;
}

.login-box {
  padding: 30px;
  border-radius: 10px;
  width: 300px;
  text-align: center;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,.08);
}

.login-box h2 {
  margin-bottom: 20px;
  color: #333;
}

.input-group {
  margin-bottom: 15px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
  color: #666;
}

.input-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

.input-group input:focus {
  border-color: #ff79a8;
  outline: none;
}

.login-btn {
  width: 100%;
  padding: 10px;
  background: #ff79a8;
  border: none;
  border-radius: 5px;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}

.login-btn:hover {
  background: #ff5c8d;
}
</style>