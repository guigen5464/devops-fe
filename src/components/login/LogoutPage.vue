<template>
  登出中...
</template>

<script>
import axios from 'axios';

export default {
  name: "LogoutPage",
  mounted() {
    axios.post('/api/logout').then((response) => {
      if (response.status === 200) {
        window.location.reload();
      }
    })
  }
}
</script>

<style scoped>

</style>