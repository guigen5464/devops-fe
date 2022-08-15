<template>
  <common-page></common-page>
  <div id="pipeline-list-div">
    <table id="pipeline-list-table">
      <thead>
      <tr>
        <td>名称</td>
        <td>运行历史</td>
        <td>部署</td>
        <td>
          <Icon type="md-settings" />
        </td>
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
          <router-link
              :to="{name:'pipelineBuildHistoryPage', params:{pipelineName: pipeline.name}}">
            <Icon type="ios-clock-outline" />
            查看
          </router-link>
        </td>
        <td>
          <router-link :to="{name:'pipelineDeployPage', params:{pipelineName: pipeline.name}}">
            前往部署
          </router-link>
        </td>
        <td>
          <router-link :to="{name:'pipelineConfigPage', params:{pipelineName: pipeline.name}}">
            <Icon type="md-create" />
            编辑
          </router-link>
        </td>
        <!--        <td>{{ pipeline.pipelinename }}</td>-->
        <!--        <td>{{ pipeline.createTime }}</td>-->
        <!--        <td>{{ pipeline.updateTime }}</td>-->
      </tr>
      </tbody>
    </table>
    <div id="create-pipeline-name-div">
      <label for="create-pipeline-name">名称: </label>
      <input id="create-pipeline-name" type="text" placeholder="流水线名称" v-model="createPipelineName">
      <button id="create-pipeline-name-button" @click="create">
        新建
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import CommonPage from "@/components/common/CommonPage";

export default {
  components: {CommonPage},
  data() {
    return {
      pipelines: [],
      createPipelineName: '',
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/jenkins/pipelines')
        .then(function (response) {
          // console.log(response.data.data);
          that.pipelines = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
  methods: {
    create() {
      axios.post('/api/jenkins/pipelines',
          {
            name: this.createPipelineName
          })
          .then(function (response) {
            // console.log(response.status);
            if (response.status === 200) {
              window.location.reload();
            }
          });
    }
  },
}
</script>

<style scoped>
@import "@/assets/css/pipeline.css";

</style>