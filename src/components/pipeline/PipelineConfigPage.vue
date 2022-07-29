<template>
  <common-page></common-page>
  <div id="pipeline-config-div">
    {{ pipelineName }}
    <div id="tools-div">
      <div>
        <template v-if="tools!=null && tools.tools!=null">
          <template v-for="(toolName, toolVersion) in tools.tools" :key="toolName">
            {{ toolName }}
            {{ toolVersion }}
          </template>
        </template>
      </div>
      <div>
        <template v-for="toolConfig in toolsConfigs" :key="toolConfig">
          {{ toolConfig.displayName }}
          <select v-model="toolVersion">
            <option v-for="version in toolConfig.versions" :key="version" :value="version">
              {{ version }}
            </option>
          </select>
          <button @click="addTool(toolConfig.name,toolVersion)">添加工具</button>
        </template>
      </div>
    </div>
    <div id="stages-div">
      <template v-if="stages!=null && stages.stages!=null">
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
      </template>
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
      <div id="createCredential">
        <table>
          <tr>
            <td>ID:</td>
            <td><input type="text" v-model="credential.id"></td>
          </tr>
          <tr>
            <td>Username:</td>
            <td><input type="text" v-model="credential.username"></td>
          </tr>
          <tr>
            <td>Password:</td>
            <td><input type="password" v-model="credential.password"></td>
          </tr>
          <tr>
            <td colspan="2">
              <button @click="createCredential()">添加</button>
              <button>取消</button>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <div>
      <button id="savePipelineConfig" @click="saveConfig()">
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
      tools: {
        tools: {},
      },
      addStepType: '',
      credential: {},
      showCreateCredential: false,
      toolsConfigs: [],
      toolVersion: '',
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/config')
        .then(function (response) {
          console.log(response.data.data);
          that.stages = response.data.data.stages;
          let responseTools = response.data.data.tools;
          if (responseTools != null && responseTools.tools != null) {
            for (let toolKey in responseTools.tools) {
              that.tools.tools[toolKey] = responseTools.tools[toolKey];
            }
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    // 获取工具配置
    axios.get('/api/jenkins/tools')
        .then(function (response) {
          console.log(response.data);
          that.toolsConfigs = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    saveConfig() {
      console.log(this.tools);
      axios.put('/api/jenkins/pipelines/' + this.pipelineName + '/config',
          {
            "stages": this.stages,
            "tools": this.tools,
          })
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
      if (this.stages === null || this.stages.stages === null) {
        this.stages = {stages: []}
      }
      this.stages.stages.push(stage);
    },
    createCredential() {
      axios.post('/api/jenkins/credentials',
          this.credential)
          .then(function (response) {
            if (response.status === 200) {
              window.location.reload();
            }
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    addTool(toolName, toolVersion) {
      this.tools.tools[toolName] = toolVersion;
      console.log(this.tools.tools);
    },
  },
}
</script>

<style scoped>
@import "@/assets/css/pipeline-config.css";

</style>