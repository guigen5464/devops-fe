<template>
  <div>
    <span class="step-head">{{ stepDisplayName }}</span>
    <span class="step-close" @click="$emit('remove')">X</span>
  </div>
</template>

<script>
export default {
  name: "StepHeadPage",
  props: {
    stepDisplayName: String,
  },
}
</script>

<style scoped>

</style>