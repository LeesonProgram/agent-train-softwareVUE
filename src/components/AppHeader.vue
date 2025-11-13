<template>
  <header class="header">
    <h1 class="title">{{ title }}</h1>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  props: {
    title: {
      type: String,
      default: '博弈对抗决策智能体训练平台'
    }
  }
}
</script>

<style scoped lang="less">
.header {
  background-color: #2c3e50;
  color: white;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.title {
  font-size: 20px;
  font-weight: 500;
}
</style>