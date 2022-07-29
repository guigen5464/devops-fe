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
      <a @click="showOrHideGitHelpTip()" href="#" class="help-button"
         title="Gitee链接"><span>?</span></a>
      <input type="text" v-model="step.args.argMap.url">
      <div id="gitHelpInfo" v-bind:class="[showGitHelpTip ? 'show-help-tip':'hide-help-tip' , 'help-tip']">
        Git链接。示例：https://gitee.com/guigen-projects/example-fe.git
      </div>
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
      stepName: 'Git',
      showGitHelpTip: false,
    }
  },
  methods: {
    showOrHideGitHelpTip() {
      this.showGitHelpTip = !this.showGitHelpTip;
    }
  }
}
</script>

<style scoped>
@import "@/assets/css/step.css";
@import "@/assets/css/common.css";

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