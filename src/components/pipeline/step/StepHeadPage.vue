<template>
  <div>
    <span class="step-head">{{ stepDisplayName }}</span>
    <Button type="error" :size="'small'" icon="md-close" @click="$emit('remove')"></Button>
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