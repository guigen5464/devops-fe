<template>
  <common-page></common-page>
  <div id="build-div">
    {{ pipelineName }}
    <div>
      <button id="buildPipelineButton" @click="buildPipeline()">
        构建流水线
      </button>
      <button id="getPipelineLogButton" @click="getPipelineLog()">
        查看构建日志
      </button>
      <div id="build-history">
        <div>
          构建历史
        </div>
        <div>
          <template v-for="run in runs" :key="run.id">
            <div>
              <span>{{ run.id }}</span>
              <span>{{ run.state }}</span>
              <span>{{ run.endTime }}</span>
              <span> <button @click="showNodes(run.id)">展示节点</button> </span>
            </div>
          </template>
        </div>
        <div id="nodes">
          <div>
            nodes
          </div>
          <template v-for="node in nodes" :key="node.id">
            <div>
              <span>{{ node.id }}</span>
              <span>{{ node.displayName }}</span>
              <span>{{ node.result }}</span>
              <span>{{ node.state }}</span>
              <span> <button @click="showSteps(node.runId, node.id)">展示步骤</button> </span>
            </div>
          </template>
        </div>
        <div id="steps">
          <div>
            steps
          </div>
          <template v-for="step in steps" :key="step.id">
            <div>
              <span>{{ step.id }}</span>
              <span>{{ step.displayName }}</span>
              <span>{{ step.result }}</span>
              <span>{{ step.state }}</span>
              <span> <button @click="showStepLog(step.runId, step.nodeId, step.id)">查看日志</button> </span>
            </div>
          </template>
        </div>
      </div>
      <div>
        <textarea id="buildLogTextArea" :value="logContext" readonly>

        </textarea>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import CommonPage from "@/components/common/CommonPage";

export default {
  components: {CommonPage},
  props: {
    pipelineName: String,
  },
  data() {
    return {
      logContext: '',
      runs: [],
      nodes: [],
      steps: [],
      // stepLog: '',
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs')
        .then(function (response) {
          // console.log(response.data);
          that.runs = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    showNodes(runId) {
      const that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes', {})
          .then(function (response) {
            // console.log(response.data.data);
            that.nodes = response.data.data;
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    showSteps(runId, nodeId) {
      const that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes/' + nodeId + '/steps', {})
          .then(function (response) {
            // console.log(response.data.data);
            that.steps = response.data.data;
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    showStepLog(runId, nodeId, stepId) {
      const that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes/' + nodeId + '/steps/' + stepId + '/log', {})
          .then(function (response) {
            console.log(response.data.data);
            // that.stepLog = response.data.data;
            that.logContext = response.data.data;
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    buildPipeline() {
      axios.post('/api/jenkins/pipelines/' + this.pipelineName + '/build', {})
          .then(function () {
            // console.log(response.data);
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    getPipelineLog() {
      var that = this;
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/last_log')
          .then(function (response) {
            console.log(response.data);
            that.logContext = response.data.data;
          })
          .catch(function (error) {
            console.log(error);
          });
    },
  },
}
</script>

<style scoped>
button#buildPipelineButton, button#getPipelineLogButton {
  width: 100px;
  height: 40px;
  background: #6ea8f0;
  margin: 15px;
}

textarea#buildLogTextArea {
  width: 80%;
  height: 600px;
  background: black;
  color: white;
}

#build-history span {
  margin: 5px;
}

</style>