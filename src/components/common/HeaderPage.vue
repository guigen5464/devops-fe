<template>
  <div id="headerDiv">
    <span>
      <router-link :to="{name:'homePage'}">
      首页
      </router-link>
    </span>
    <span>
      <router-link :to="{name:'pipelinePage'}">
      流水线
      </router-link>
    </span>
    <span>
      <router-link :to="{name:'logoutPage'}">
      登出
      </router-link>
    </span>

  </div>
</template>

<script>
export default {
  name: "HeaderPage"
}
</script>

<style scoped>
#headerDiv span a {
  text-decoration: none;
  color: black;
}

</style>