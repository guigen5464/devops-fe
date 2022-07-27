<template>
  <div id="login-div">
    <div>
      <input id="username" type="text" placeholder="用户名" v-model="username">
    </div>
    <div>
      <input id="passwd" type="text" placeholder="密码" v-model="passwd">
    </div>
    <div>
      <button id="login-button" @click="login">
        登录
      </button>
    </div>
    <div>
      <label>其他方式:</label>
      <div>
        <span style="margin: 5px;"><a href="/auth/gitlab">GitLab</a></span>
        <span style="margin: 5px;"><a href="/login/oauth2/gitee">Gitee</a></span>
      </div>
      <div>
        <span style="margin: 5px;"><a referrerpolicy="same-origin" href="http://127.0.0.1:3000/login/oauth2/gitee-fe">本地前后端对接测试 Gitee</a></span>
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
      username: 'testuser',
      passwd: 'abc',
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
          })
          .catch(function (error) {
            console.log(that.username);
            console.log(error);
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
        })
        .catch(function (error) {
          console.log(error);
        });
  }
}
</script>

<style scoped>

</style>