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
    }
  }
}
</script>

<style scoped>

</style>