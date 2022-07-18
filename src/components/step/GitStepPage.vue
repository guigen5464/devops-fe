<template>
  <div class="gitDiv">
    <!--    {{ step }}-->
    <h3>Git</h3>
    <div>
      <label>
        credentials:
      </label>
      <input type="text" v-model="step.args.argMap.credentialsId">
    </div>
    <div>
      <label>
        url:
      </label>
      <input type="text" v-model="step.args.argMap.url">
    </div>
  </div>
</template>

<script>
export default {
  name: "GitStepPage",
  props: {
    step: Object,
  },
}
</script>

<style scoped>

div.gitDiv {
  background: #eeedf0;
  width: 80%;
  margin: auto;
}

div.textareaDiv {
  text-align: center;
}

textarea.gitText {
  width: 72%;
  height: 60px;
}

</style>