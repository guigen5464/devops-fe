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
          <Button type="info" ghost @click="addTool(toolConfig.name,toolVersion)">
            添加工具
          </Button>
        </template>
      </div>
    </div>
    <div id="stages-div">
      <template v-if="stages!=null">
        <div v-for="stage in stages" :key="stage">
          <!-- 父阶段名称         -->
          <Title :level="3" v-model="stage.name" editable></Title>
          <!--  childStage        -->
          <template v-for="childStage in stage.stages" :key="childStage">
            <!--  子阶段名称            -->
            <Paragraph v-model="childStage.name" editable></Paragraph>
            <div v-for="branch in childStage.branches" :key="branch">
              <div v-for="(step,index) in branch.steps" :key="step">
                <div v-if="step.name==='git'">
                  <git-step-page :step="step"
                                 :stepDisplayName="'git'"
                                 :toolConfigs="toolsConfigs"
                                 @remove="branch.steps.splice(index, 1)"></git-step-page>
                </div>
                <div v-else-if="step.name==='echo'">
                  <echo-step-page :step="step"
                                  :stepDisplayName="'echo'"
                                  @remove="branch.steps.splice(index, 1)"></echo-step-page>
                </div>
                <div v-else-if="step.name==='sh'">
                  <shell-step-page :step="step"
                                   :stepDisplayName="'shell'"
                                   @remove="branch.steps.splice(index, 1)"></shell-step-page>
                </div>
              </div>
            </div>
          </template>
        </div>
      </template>
      <div id="addStepDiv">
        <select id="addStepTypeOption" v-model="addStepType">
          <option value="" selected disabled>请选择</option>
          <option value="echo">echo</option>
          <option value="sh">shell</option>
          <option value="git">git</option>
        </select>
        <Button id="addStepButton" type="info" ghost @click="addStep()">
          添加阶段
        </Button>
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
              <Button type="info" ghost @click="createCredential()">添加</Button>
              <Button type="default" ghost>取消</Button>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <div>
      <Button type="primary" id="savePipelineConfig" @click="saveConfig()">
        保存
      </Button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import {redirectToPipeline} from "@/route-forward";
import GitStepPage from "@/components/pipeline/step/GitStepPage";
import EchoStepPage from "@/components/pipeline/step/EchoStepPage";
import ShellStepPage from "@/components/pipeline/step/ShellStepPage";
import CommonPage from "@/components/common/CommonPage";
import {Paragraph} from "view-ui-plus";

export default {
  components: {Paragraph, CommonPage, ShellStepPage, EchoStepPage, GitStepPage},
  props: {
    pipelineName: String,
  },
  data() {
    return {
      stages: [],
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
          // console.log(response.data.data);
          if (response.data.data != null) {
            that.stages = response.data.data.stages;
            let responseTools = response.data.data.tools;
            if (responseTools != null && responseTools.tools != null) {
              for (let toolKey in responseTools.tools) {
                that.tools.tools[toolKey] = responseTools.tools[toolKey];
              }
            }
          }
        });
    // 获取工具配置
    axios.get('/api/jenkins/tools')
        .then(function (response) {
          // console.log(response.data);
          that.toolsConfigs = response.data.data;
        });
  },
  methods: {
    saveConfig() {
      console.log(this.tools);
      console.log(this.stages);
      axios.put('/api/jenkins/pipelines/' + this.pipelineName + '/config',
          {
            "stages": this.stages,
            "tools": this.tools,
          })
          .then(function (response) {
            if (response.status === 200) {
              redirectToPipeline();
            }
          });
    },
    addStep() {
      console.log(this.addStepType);
      const stage = {
        name: 'New Stage',
        stages: [{
          name: 'New Task',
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
        }]
      };
      if (this.stages === null) {
        this.stages = []
      }
      this.stages.push(stage);
      console.log(this.stages)
    },
    createCredential() {
      axios.post('/api/jenkins/credentials',
          this.credential)
          .then(function (response) {
            if (response.status === 200) {
              window.location.reload();
            }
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