<template>
  <div class="echoDiv">
    <div>
      <Title :level="3" class="ivu-inline-block" v-model="stepDisplayName"></Title>
      <Button type="error" :size="'small'" icon="md-close" @click="$emit('remove')"></Button>
    </div>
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
    stepDisplayName: String,
    toolsConfigs: [],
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