<template>
  <div class="gitDiv">
    <!--    {{ step }}-->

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
  data() {
    return {
      stepName: 'Git'
    }
  },
}
</script>

<style scoped>
@import "@/assets/css/step.css";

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