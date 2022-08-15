<template>
  <div class="shellDiv">
    <div>
      <Title :level="3" class="ivu-inline-block" v-model="stepDisplayName"></Title>
      <Button type="error" :size="'small'" icon="md-close" @click="$emit('remove')"></Button>
    </div>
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
    stepDisplayName: String,
    toolsConfigs: [],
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