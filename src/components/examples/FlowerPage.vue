<template>
  <div class="heart">
    <div class="left">
    </div>
    <div class="right">
    </div>
  </div>
</template>

<script>
export default {
  name: "FlowerPage"
}
</script>

<style scoped>

.heart {
  width: 200px;
  height: 200px;
  /*background-color: cornflowerblue;*/
  margin: 150px auto;
  /*linear匀速 infinite循环播放 alternate反向循环*/
  animation: beat 0.7s linear infinite alternate;
  /*缩放*/
}

/*关键帧（画面）*/
@keyframes beat {
  /*动画开始的画面*/
  0% {
    transform: scale(1);
  }
  /*动画结束的画面*/
  100% {
    transform: scale(1.1);
  }
}

.left, .right {
  width: 100px;
  height: 160px;
  background-color: pink;
  float: left;
  border-radius: 50px 50px 5px 5px;
  /* 横向 钟祥 模糊度  */
  box-shadow: 1px 1px 1px 1px pink;
}

.left {
  transform: translateX(27px) rotate(-45deg);
}

.right {
  transform: translateX(-27px) rotate(45deg);
}
</style>