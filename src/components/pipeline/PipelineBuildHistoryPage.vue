<template>
  <common-page></common-page>
  <div id="build-div">
    {{ pipelineName }}
    <div>
      <button id="buildPipelineButton" @click="buildPipeline()">
        构建流水线
      </button>
      <div id="build-history">
        <div>
          构建历史
        </div>
        <div>
          <table>
            <tr>
              <th>记录</th>
              <th>状态</th>
              <th>结果</th>
              <th>结束时间</th>
              <th>展示节点</th>
            </tr>
            <tr v-for="run in runs" :key="run.id">
              <td>{{ run.id }}</td>
              <td>{{ run.state }}</td>
              <td>{{ run.result }}</td>
              <td>{{ formatDate(run.endTime) }}</td>
              <td>
                <span>
                  <router-link
                      :to="{name:'pipelineBuildPage',
                    params:{pipelineName:this.pipelineName, buildId:run.id}}">
                  查看
                </router-link>
                </span>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import formatDate from '@/assets/js/common.js';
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
    formatDate,
    buildPipeline() {
      axios.post('/api/jenkins/pipelines/' + this.pipelineName + '/build', {})
          .then(function () {
            // console.log(response.data);
          })
          .catch(function (error) {
            console.log(error);
          });
    },
  },
}
</script>

<style scoped>

#build-history span {
  margin: 5px;
}

</style>