<template>
  <div>
    <login-check-page></login-check-page>
    <header-page></header-page>
  </div>
</template>

<script>
import LoginCheckPage from "@/components/login/LoginCheckPage";
import HeaderPage from "@/components/common/HeaderPage";

export default {
  name: "CommonPage",
  components: {HeaderPage, LoginCheckPage}
}
</script>

<style scoped>

</style>