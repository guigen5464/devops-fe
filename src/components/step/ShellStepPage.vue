<template>
  <div class="shellDiv">
    <!--    {{ step }}-->
    <h3>Shell</h3>
    <div class="textareaDiv">
      <textarea class="shellTextarea"
                v-model="Object.values(step.args.argMap)[0]">
      </textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: "ShellStepPage",
  props: {
    stepProp: Object,
  },
  data() {
    return {
      step: this.stepProp,
    }
  },
}

</script>

<style scoped>

div.shellDiv {
  background: #eeedf0;
  width: 80%;
  margin: auto;
}

div.textareaDiv {
  text-align: center;
}

textarea.shellTextarea {
  width: 72%;
  height: 60px;
}

</style>