<template>
  <h1>You did it!</h1>
  <h2>{{ store.state.name }}</h2>
  <el-button>Click me</el-button>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>
<script setup lang="ts">
import { ElButton } from 'element-plus'
import { useStore } from 'vuex'
const store = useStore()
</script>

<style scoped></style>
