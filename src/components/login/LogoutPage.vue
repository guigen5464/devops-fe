<template>
  登出中...
</template>

<script>
import axios from 'axios';

export default {
  name: "LogoutPage",
  mounted() {
    const that = this;
    axios.post('/api/logout').then((response) => {
      if (response.status === 200) {
        that.$router.push({name: 'loginPage'})
      }
    })
  }
}
</script>

<style scoped>

</style>