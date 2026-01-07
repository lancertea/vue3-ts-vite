<template>
  <div class="page-content">
    <hy-table :listData="dataList" v-bind="contentTableConfig">
      <!-- 1.header中的插槽 -->
      <template #headerHandler>
        <el-button type="primary" size="medium">新建用户</el-button>
      </template>
      <!-- 2.列中的插槽 -->
      <template #status="scope">
        <el-button size="small" :type="scope.row.enable ? 'success' : 'danger'" plain>{{
          scope.row.enable ? '启用' : '禁用'
        }}</el-button>
      </template>
      <template #createAt="scope">
        <strong>{{ formatUtcString(scope.row.createAt) }}</strong>
      </template>
      <template #updateAt="scope">
        <strong>{{ formatUtcString(scope.row.updateAt) }}</strong>
      </template>
      <template #handler>
        <div class="handle-btns">
          <el-button size="mini" type="text">编辑</el-button>
          <el-button size="mini" type="text">删除</el-button>
        </div>
      </template>
    </hy-table>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { PropType } from 'vue'
import { useStore } from '@/store'
import HyTable from '@/base-ui/table'
import type { IContentTableConfig } from '../types'
import { formatUtcString } from '@/utils/date-format'

export default defineComponent({
  name: 'pageContent',
  components: {
    HyTable,
  },
  props: {
    contentTableConfig: {
      type: Object as PropType<IContentTableConfig>,
      required: true,
    },
    pageName: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const store = useStore()
    // 2.发送网络请求
    const getPageData = (queryInfo: any = {}) => {
      store.dispatch('system/getPageListAction', {
        pageName: props.pageName,
        queryInfo: {
          offset: 0,
          size: 10,
          ...queryInfo,
        },
      })
    }
    getPageData()
    const dataList = computed(() => store.getters[`system/pageListData`](props.pageName))

    return {
      dataList,
      formatUtcString,
      getPageData,
    }
  },
})
</script>

<style scoped></style>
