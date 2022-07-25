<template>
  <common-page></common-page>
  <div id="deploy-div">
    {{ pipelineName }}
    <div>
      <button id="startDeploy" @click="deployPods()">
        开始部署
      </button>
      <button id="removeDeploy" @click="removePods()">
        删除部署
      </button>
      <button id="getPodLog" @click="getPodLog()">
        查看部署日志
      </button>
      <div>
        <textarea id="podLogTextArea" :value="logContext" readonly>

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
    }
  },
  methods: {
    deployPods() {
      axios.post('/api/k8s/pipelines/' + this.pipelineName + '/deploy', {})
          .then(function (response) {
            console.log(response.data);
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    removePods() {
      axios.delete('/api/k8s/pipelines/' + this.pipelineName + '/deploy', {})
          .then(function (response) {
            console.log(response.data);
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    getPodLog() {
      var that = this;
      axios.get('/api/k8s/pipelines/' + this.pipelineName + '/log')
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
div#deploy-div button {
  width: 100px;
  height: 40px;
  background: #6ea8f0;
  margin: 15px;
}

textarea#podLogTextArea {
  width: 80%;
  height: 600px;
}

</style>