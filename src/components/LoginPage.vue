<template>
  <div id="login-div">
    <div>
      <input id="username" type="text" placeholder="用户名">
    </div>
    <div>
      <input id="password" type="text" placeholder="密码">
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
  emits: [
    'login'
  ],
  methods: {
    login() {
      console.log('abc');
      console.log(document.getElementById("username"));
      console.log(document.getElementById("password"));
      axios.post('/api/', {})
          .then(function (response) {
            console.log(response);
          })
          .catch(function (error) {
            console.log(error);
          });
    }
  }
}
</script>

<style scoped>

</style>