<template>
  <div class="echoDiv">
    <!--    {{ step }}-->
    <h3>Echo</h3>
    <div class="textareaDiv">
      <textarea class="echoTextarea"
                v-model="Object.values(step.args.argMap)[0]">
      </textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: "EchoStepPage",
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

div.echoDiv {
  background: #eeedf0;
  width: 80%;
  margin: auto;
}

div.textareaDiv {
  text-align: center;
}

textarea.echoTextarea {
  width: 72%;
  height: 60px;
}

</style>