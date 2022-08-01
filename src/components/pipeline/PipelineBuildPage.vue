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
      <div id="build-info">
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
              <span> <button>展示步骤</button> </span>
              <template v-for="step in node.steps" :key="step.id">
                <div style="background-color: darkgrey">
                  <span>{{ step.id }}</span>
                  <span>{{ step.displayName }}</span>
                  <span>{{ step.result }}</span>
                  <span>{{ step.state }}</span>
                  <span> <button @click="showStepLog(step.runId, step.nodeId, step.id)">查看日志</button> </span>
                </div>
              </template>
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
    buildId: String,
  },
  data() {
    return {
      logContext: '',
      nodes: [],
      steps: [],
      // stepLog: '',
    }
  },
  mounted() {
    const that = this;
    axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + this.buildId + '/nodes', {})
        .then(function (response) {
          // console.log(response.data.data);
          that.nodes = response.data.data;
          for (let i = 0; i < that.nodes.length; i++) {
            that.showSteps(that.buildId, that.nodes[i].id, that.nodes[i]);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    showSteps(runId, nodeId, node) {
      axios.get('/api/jenkins/pipelines/' + this.pipelineName + '/runs/' + runId + '/nodes/' + nodeId + '/steps', {})
          .then((response) => {
            node.steps = response.data.data;
            return response.data.data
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