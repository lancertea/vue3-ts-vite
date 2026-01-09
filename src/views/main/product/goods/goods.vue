<template>
  <div class="goods">
    <page-content :contentTableConfig="contentTableConfig" pageName="goods" ref="pageContentRef">
      <!-- 1.header中的插槽 -->
      <template #headerHandler>
        <el-button type="primary" size="default">新建商品</el-button>
      </template>
      <!-- 2.列中的插槽 -->
      <template #oldPrice="scope">
        <span style="text-decoration: line-through; color: #999">¥{{ scope.row.oldPrice }}</span>
      </template>
      <template #newPrice="scope">
        <span style="color: #f56c6c; font-weight: bold">¥{{ scope.row.newPrice }}</span>
      </template>
      <template #image="scope">
        <el-image
          style="width: 60px; height: 60px"
          :src="scope.row.imgUrl"
          :preview-src-list="[scope.row.imgUrl]"
          fit="cover"
        ></el-image>
      </template>
      <template #status="scope">
        <el-button size="small" :type="scope.row.status ? 'success' : 'danger'" plain>{{
          scope.row.status ? '上架' : '下架'
        }}</el-button>
      </template>
      <!-- <template #createAt="scope">
        <strong>{{ formatUtcString(scope.row.createAt) }}</strong>
      </template>
      <template #updateAt="scope">
        <strong>{{ formatUtcString(scope.row.updateAt) }}</strong>
      </template>
      <template #handler>
        <div class="handle-btns">
          <el-button size="small" type="link">编辑</el-button>
          <el-button size="small" type="link">删除</el-button>
        </div>
      </template> -->
    </page-content>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import PageContent from '@/components/page-content'
import { contentTableConfig } from './config/content.config'
import { formatUtcString } from '@/utils/date-format'

export default defineComponent({
  name: 'goods',
  components: {
    PageContent,
  },
  setup() {
    return {
      contentTableConfig,
      formatUtcString,
    }
  },
})
</script>

<style scoped></style>
