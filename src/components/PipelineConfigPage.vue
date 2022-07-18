<template>
  <div id="pipeline-config-div">
    {{ pipelineName }}
    <div v-for="stage in stages" :key="stage">
      <div v-for="branch in stage.branches" :key="branch">
        <div v-for="step in branch.steps" :key="step">
          <div v-if="step.name==='git'">
            <git-step-page :stepProp="step"></git-step-page>
          </div>
          <div v-else-if="step.name==='echo'">
            <echo-step-page :stepProp="step"></echo-step-page>
          </div>
          <div v-else-if="step.name==='sh'">
            <shell-step-page :stepProp="step"></shell-step-page>
          </div>
        </div>
      </div>
    </div>
    <div>
      <button id="savePipelineConfig" @click="echoabc">
        保存
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import GitStepPage from "@/components/step/GitStepPage";
import EchoStepPage from "@/components/step/EchoStepPage";
import ShellStepPage from "@/components/step/ShellStepPage";

export default {
  components: {ShellStepPage, EchoStepPage, GitStepPage},
  computed: {
    pipelineName() {
      // 我们很快就会看到 `params` 是什么
      return this.$route.params.pipelineName;
    },
  },
  data() {
    return {
      stages: [],
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/config/stages')
        .then(function (response) {
          console.log(response.data);
          that.stages = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    create() {
      console.log("create... method not completed.");
    },
    echoabc() {
      console.log('abc');
    }
  },
}
</script>

<style scoped>
button#savePipelineConfig {
  width: 100px;
  height: 40px;
  background: #6ea8f0;
}

</style>