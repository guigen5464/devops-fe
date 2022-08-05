<template>
  <div class="login-body">
    <div id="login-page">
      <div class="login-container">
        <form>
          <div class="login-switch login-line">
            <a class="login-switch login-switch-account" href="#">账号登陆</a>
            <a class="login-switch login-switch-phone" href="#">手机号登录</a>
          </div>
          <div class="login-line">
            <input id="username" type="text" placeholder="用户名" v-model="username">
          </div>
          <div class="login-line">
            <input id="passwd" type="text" placeholder="登录密码" v-model="passwd">
          </div>
          <div class="login-line">
            <button id="login-button" @click="login()">
              登录
            </button>
          </div>
          <div class="other-way login-line">
            <div class="other-way-label">
              <label>其他方式</label>
            </div>
            <div class="other-way-content">
              <a href="/auth/gitlab" title="Gitlab">
                <img src="~@/assets/images/gitlab.png" alt="暂无"/>
              </a>
              <a href="/login/oauth2/gitee" title="Gitee">
                <img src="~@/assets/images/gitee.png" alt="暂无"/>
              </a>
              <a referrerpolicy="same-origin" href="http://127.0.0.1:3000/login/oauth2/gitee-fe"
                 title="本地调试">
                本地调试
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>

</template>

<script>
import axios from 'axios';

export default {
  name: "LoginPage",
  data() {
    return {
      username: '',
      passwd: '',
      // username: 'testuser',
      // passwd: 'abc',
    }
  },
  emits: [
    'login'
  ],
  methods: {
    login() {
      var that = this;
      axios.post('/api/login', {
        username: that.username,
        passwd: that.passwd
      })
          .then(function (response) {
            console.log(response.data);
            if (response.data.user != null) {
              that.$router.push({name: 'homePage'})
            }
          });
    },
  },
  mounted() {
    // 登录验证。如果已经登录跳转到首页
    const that = this;

    axios.get('/api/user/info')
        .then(function (response) {
          console.log(response.data);
          if (response.data.user != null) {
            that.$router.push({name: 'homePage'})
          }
        });
  }
}
</script>

<style scoped>
@import "@/assets/css/login.css";

</style>