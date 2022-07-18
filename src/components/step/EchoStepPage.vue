<template>
  <div class="echoDiv">
    <h3>Echo</h3>

    <div class="textareaDiv">
      <textarea class="echoTextarea"
                v-model="step.args.argMap['<anonymous>']"
                @change="logChange()">
      </textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: "EchoStepPage",
  props: {
    step: Object,
  },
  methods: {
    logChange() {

    },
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