<template>
  <common-page></common-page>
  <div id="build-div">
    <div>
      <div id="build-info">
        <div>
          <span>#{{ run.id }}</span>&nbsp;
          <span>{{ run.result }}</span>
        </div>
        <table>
          <tr>
            <td>开始时间</td>
            <td>{{ formatDate(run.startTime) }}</td>
          </tr>
          <tr>
            <td>持续时间</td>
            <td>{{ run.durationInMillis / 1000 }}秒</td>
          </tr>
        </table>
        <!--        <button id="buildPipelineButton" @click="buildPipeline()">-->
        <!--          构建流水线-->
        <!--        </button>-->
        <!--        <button id="getPipelineLogButton" @click="getPipelineLog()">-->
        <!--          查看构建日志-->
        <!--        </button>-->
      </div>
      <div id="build-steps">
        <template v-for="node in nodes" :key="node.id">
          <div class="stageDiv">
            <div>
              <table class="stage-table">
                <tr>
                  <td>ID</td>
                  <td>{{ node.id }}</td>
                </tr>
                <tr>
                  <td>名称</td>
                  <td>{{ node.displayName }}</td>
                </tr>
                <tr>
                  <td>结果</td>
                  <td>{{ node.result }}</td>
                </tr>
                <tr>
                  <td>状态</td>
                  <td>{{ node.state }}</td>
                </tr>
              </table>
            </div>
            <a class="display-log" href="#" @click="displayBuildLog(node.steps)">日志</a>
          </div>
        </template>
      </div>
      <div id="build-log-div">
        <div id="build-log-steps-div">
          <template v-for="step in steps" :key="step.id">
            <div>
              <a href="#" @click="showStepLog(step.runId, step.nodeId, step.id)">
                {{ step.displayName }}
              </a>
            </div>
            <!--            <div style="background-color: darkgrey">-->
            <!--              <span>{{ step.id }}</span>-->
            <!--              <span>{{ step.displayName }}</span>-->
            <!--              <span>{{ step.result }}</span>-->
            <!--              <span>{{ step.state }}</span>-->
            <!--              <span> <button >查看日志</button> </span>-->
            <!--            </div>-->
          </template>
        </div>
        <div id="build-log-textarea-div">
          <textarea id="buildLogTextArea" :value="logContext" readonly>

          </textarea>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import CommonPage from "@/components/common/CommonPage";
import formatDate from "@/assets/js/common";

export default {
  components: {CommonPage},
  props: {
    pipelineName: String,
    buildId: String,
  },
  data() {
    return {
      run: Object,
      logContext: '',
      nodes: [],
      steps: [],
      // stepLog: '',
    }
  },
  mounted() {
    const that = this;
    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + this.buildId, {})
        .then(function (response) {
          // console.log(response.data.data);
          that.run = response.data;
        });
    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + this.buildId + '/nodes', {})
        .then(function (response) {
          // console.log(response.data.data);
          that.nodes = response.data.data;
          for (let i = 0; i < that.nodes.length; i++) {
            that.showSteps(that.buildId, that.nodes[i].id, that.nodes[i]);
          }
        });
  },
  methods: {
    formatDate,
    showSteps(runId, nodeId, node) {
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes/' + nodeId + '/steps', {})
          .then((response) => {
            node.steps = response.data.data;
            return response.data.data
          });
    },
    displayBuildLog(steps) {
      this.steps = steps;
    },
    showStepLog(runId, nodeId, stepId) {
      const that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes/' + nodeId + '/steps/' + stepId + '/log', {})
          .then(function (response) {
            console.log(response.data.data);
            // that.stepLog = response.data.data;
            if (response.data.data.length === 0) {
              that.logContext = '没有日志';
            } else {
              that.logContext = response.data.data;
            }
          });
    },
    buildPipeline() {
      axios.post('/api/jenkins/pipelines/' + this.pipelineName + '/build', {})
          .then(function () {
            // console.log(response.data);
          });
    },
    getPipelineLog() {
      var that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/last_log')
          .then(function (response) {
            console.log(response.data);
            that.logContext = response.data.data;
          });
    },
  },
}
</script>

<style scoped>
@import "@/assets/css/pipeline-build.css";

button#buildPipelineButton, button#getPipelineLogButton {
  width: 100px;
  height: 40px;
  background: #6ea8f0;
  margin: 15px;
}

</style>