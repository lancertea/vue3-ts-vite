<template>
  <div class="menu">
    <page-content :contentTableConfig="contentTableConfig" pageName="menu" ref="pageContentRef">
      <!-- 1.header中的插槽 -->
      <template #headerHandler>
        <el-button type="primary" size="default">新建菜单</el-button>
      </template>
      <!-- 2.列中的插槽 -->
      <template #type="scope">
        <el-tag :type="scope.row.type === 1 ? 'primary' : 'success'">
          {{ scope.row.type === 1 ? '目录' : scope.row.type === 2 ? '菜单' : '按钮' }}
        </el-tag>
      </template>
      <template #icon="scope">
        <i :class="scope.row.icon" v-if="scope.row.icon"></i>
        <span v-else>-</span>
      </template>
    </page-content>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PageContent from '@/components/page-content'
import { contentTableConfig } from './config/content.config'

export default defineComponent({
  name: 'MenuPage',
  components: {
    PageContent,
  },
  setup() {
    return {
      contentTableConfig,
    }
  },
})
</script>

<style scoped></style>
