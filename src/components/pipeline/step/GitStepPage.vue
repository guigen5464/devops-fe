<template>
  <div class="gitDiv">
    <!--    {{ step }}-->
    <div>
      <Title :level="3" class="ivu-inline-block" v-model="stepDisplayName"></Title>
      <Button type="error" :size="'small'" icon="md-close" @click="$emit('remove')"></Button>
    </div>
    <div id="gitStepContent">
      <div>
        <label>
          credentials:
        </label>
        <select v-model="step.args.argMap.credentialsId">
          <option v-for="credential in credentials" :key="credential.id" :value="credential.id">
            {{ credential.id }}
          </option>
        </select>
      </div>
      <div>
        <label>
          url:
        </label>
        <a @click="showOrHideGitHelpTip()" href="#" class="help-button"
           title="Gitee链接"><span>?</span></a>
        <input type="text" v-model="step.args.argMap.url">
        <div id="gitHelpInfo" v-bind:class="[showGitHelpTip ? 'show-help-tip':'hide-help-tip' , 'help-tip']">
          Git链接。示例：https://gitee.com/guigen-projects/example-fe.git or http://gitlab.guigen.work/guigen5464/example-fe.git
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import axios from "axios";

export default {
  name: "GitStepPage",
  props: {
    step: Object,
    stepDisplayName: String,
    toolsConfigs: [],
  },
  data() {
    return {
      stepName: 'Git',
      showGitHelpTip: false,
      credentials: [],
    }
  },
  mounted() {
    // 获取证书
    const that = this;

    axios.get('/api/jenkins/credentials')
        .then(function (response) {
          // console.log(response.data);
          that.credentials = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    showOrHideGitHelpTip() {
      this.showGitHelpTip = !this.showGitHelpTip;
    }
  }
}
</script>

<style scoped>
@import "@/assets/css/common.css";
@import "@/assets/css/git-step.css";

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