<template>
  <template>
  </template>
</template>

<script>
import axios from 'axios';


export default {
  name: "LoginCheckPage",
  mounted() {
    // 登录验证
    const that = this;

    axios.get('/api/user/info')
        .then(function (response) {
          // console.log(response.data);
          if (response.data.user == null) {
            that.$router.push({name: 'loginPage'})
          }
        })
        .catch(function (error) {
          console.log(error);
        });
  },
}
</script>

<style scoped>

</style>