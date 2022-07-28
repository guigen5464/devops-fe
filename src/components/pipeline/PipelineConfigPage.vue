<template>
  <common-page></common-page>
  <div id="pipeline-config-div">
    {{ pipelineName }}
    <div id="stages-div">
      <div v-for="stage in stages.stages" :key="stage">
        <input type="text" class="stageName" v-model="stage.name"/>
        <div v-for="branch in stage.branches" :key="branch">
          <div v-for="(step,index) in branch.steps" :key="step">
            <div v-if="step.name==='git'">
              <step-head-page @remove="branch.steps.splice(index, 1)" :stepDisplayName="'git'"></step-head-page>
              <git-step-page :step="step"></git-step-page>
            </div>
            <div v-else-if="step.name==='echo'">
              <step-head-page @remove="branch.steps.splice(index, 1)" :stepDisplayName="'echo'"></step-head-page>
              <echo-step-page :step="step"></echo-step-page>
              <!--            <echo-step-page v-model="step"></echo-step-page>-->
            </div>
            <div v-else-if="step.name==='sh'">
              <step-head-page @remove="branch.steps.splice(index, 1)" :stepDisplayName="'shell'"></step-head-page>
              <shell-step-page :step="step"></shell-step-page>
            </div>
          </div>
        </div>
      </div>
      <div id="addStepDiv">
        <select id="addStepTypeOption" v-model="addStepType">
          <option value="" selected disabled>请选择</option>
          <option value="echo">echo</option>
          <option value="sh">shell</option>
          <option value="git">git</option>
        </select>
        <button id="addStepButton" @click="addStep()">
          添加步骤
        </button>
      </div>
    </div>
    <div>
      <button id="savePipelineConfig" @click="saveStages()">
        保存
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import {redirectToPipeline} from "@/route-forward";
import GitStepPage from "@/components/pipeline/step/GitStepPage";
import EchoStepPage from "@/components/pipeline/step/EchoStepPage";
import ShellStepPage from "@/components/pipeline/step/ShellStepPage";
import StepHeadPage from "@/components/pipeline/step/StepHeadPage";
import CommonPage from "@/components/common/CommonPage";

export default {
  components: {CommonPage, StepHeadPage, ShellStepPage, EchoStepPage, GitStepPage},
  props: {
    pipelineName: String,
  },
  data() {
    return {
      stages: {
        stages: []
      },
      addStepType: '',
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/config/stages')
        .then(function (response) {
          // console.log(response.data);
          that.stages = response.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    saveStages() {
      axios.put('/api/jenkins/pipelines/' + this.pipelineName + '/config/stages',
          this.stages)
          .then(function (response) {
            if (response.status === 200) {
              redirectToPipeline();
            }
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    addStep() {
      const stage = {
        name: 'New Stage',
        branches: [
          {
            steps: [
              {
                name: this.addStepType,
                args: {
                  argMap: {}
                }
              }
            ]
          }
        ]
      };
      this.stages.stages.push(stage);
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


div#addStepDiv {
  background: #eeedf0;
  width: 80%;
  margin: auto;
}

input.stageName {
  margin-left: 10%;
}

</style>