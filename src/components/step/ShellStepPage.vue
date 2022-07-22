<template>
  <div class="shellDiv">
    <div class="textareaDiv">
      <textarea class="shellTextarea"
                v-model="step.args.argMap['<anonymous>']"
                @change="logChange()">
      </textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: "ShellStepPage",
  props: {
    step: Object,
  },
  methods: {
    logChange() {
      console.log(this.step);
      console.log(JSON.stringify(this.step));
    }
  },
}

</script>

<style scoped>
@import "@/assets/css/step.css";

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