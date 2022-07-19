<template>
  <div id="pipeline-list-div">
    <table id="pipeline-list-table">
      <thead>
      <tr>
        <td>name</td>
        <td>编辑</td>
        <td>部署</td>
      </tr>
      </thead>
      <tbody>
      <tr v-for="pipeline in pipelines"
          :key="pipeline.name">
        <!--        <td>{{ pipeline.id }}</td>-->
        <td>
          {{ pipeline.name }}
        </td>
        <td>
          <router-link :to="{name:'pipelineConfigPage', params:{pipelineName: pipeline.name}}">
            编辑
          </router-link>
        </td>
        <td>
          <router-link :to="{name:'pipelineDeployPage', params:{pipelineName: pipeline.name}}">
            部署
          </router-link>
        </td>
        <!--        <td>{{ pipeline.pipelinename }}</td>-->
        <!--        <td>{{ pipeline.createTime }}</td>-->
        <!--        <td>{{ pipeline.updateTime }}</td>-->
      </tr>
      </tbody>
    </table>
    <button id="create-pipeline-button" @click="create">
      新建
    </button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      pipelines: []
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines')
        .then(function (response) {
          console.log(response.data.data);
          that.pipelines = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    create() {
      console.log("create... method not completed.");
    }
  },
}
</script>

<style scoped>

</style>