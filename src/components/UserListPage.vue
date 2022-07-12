<template>
  <div id="user-list-div">
    <table id="user-list-table">
      <tr v-for="user in users"
          :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.username }}</td>
        <td>{{ user.createTime }}</td>
        <td>{{ user.updateTime }}</td>
      </tr>
    </table>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      users: []
    }
  },
  mounted() {
    const that = this;

    axios.get('/api/users')
        .then(function (response) {
          console.log(response.data.data);
          that.users = response.data.data;
        })
        .catch(function (error) {
          console.log(error);
        });
  },
}
</script>

<style scoped>

</style>