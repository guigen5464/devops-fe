<template>
  <div class="shellDiv">
    <!--    {{ step }}-->
    <h3>Shell</h3>
    <div class="textareaDiv">
      <textarea class="shellTextarea"
                v-model="Object.values(step.args.argMap)[0]"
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