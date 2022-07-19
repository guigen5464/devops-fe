<template>
  <div id="deploy-div">
    {{ pipelineName }}
    <div>
      <button id="startDeploy" @click="deployPods()">
        开始部署
      </button>
      <button id="removeDeploy" @click="removePods()">
        删除部署
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  props: {
    pipelineName: String,
  },
  methods: {
    deployPods() {
      console.log('deploy');
      axios.post('/api/jenkins/pipelines/' + this.pipelineName + '/deploy', {})
          .then(function (response) {
            console.log(response.data);
          })
          .catch(function (error) {
            console.log(error);
          });
    },
    removePods() {
      console.log('deploy');
      axios.delete('/api/jenkins/pipelines/' + this.pipelineName + '/deploy', {})
          .then(function (response) {
            console.log(response.data);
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

</style>