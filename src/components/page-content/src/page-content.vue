<template>
  <div class="page-content">
    <hy-table
      :listData="dataList"
      :listCount="dataCount"
      v-bind="contentTableConfig"
      v-model:pageInfo="pageInfo"
    >
      <!-- 1.header中的插槽 -->
      <template #headerHandler>
        <el-button v-if="isCreate" type="primary" size="medium"
          >新建{{ contentTableConfig.title }}</el-button
        >
      </template>
      <!-- 透传所有从父组件传递的插槽到 hy-table -->
      <template v-for="(_, slotName) in $slots" :key="slotName" #[slotName]="scope">
        <slot :name="slotName" v-bind="scope"></slot>
      </template>

      <!-- 根据 contentTableConfig 中的 slotName 动态生成默认插槽 -->
      <template v-for="item in defaultSlotNames" :key="item.slotName" #[item.slotName]="scope">
        <!-- status 默认插槽 -->
        <template v-if="item.slotName === 'status'">
          <el-button
            size="small"
            :type="
              (scope.row.enable !== undefined ? scope.row.enable : scope.row.status)
                ? 'success'
                : 'danger'
            "
            plain
          >
            {{
              (scope.row.enable !== undefined ? scope.row.enable : scope.row.status)
                ? '启用'
                : '禁用'
            }}
          </el-button>
        </template>
        <!-- createAt 默认插槽 -->
        <template v-else-if="item.slotName === 'createAt'">
          <strong>{{ formatUtcString(scope.row.createAt) }}</strong>
        </template>
        <!-- updateAt 默认插槽 -->
        <template v-else-if="item.slotName === 'updateAt'">
          <strong>{{ formatUtcString(scope.row.updateAt) }}</strong>
        </template>
        <!-- handler 默认插槽 -->
        <template v-else-if="item.slotName === 'handler'">
          <div class="handle-btns">
            <el-button v-if="isUpdate" size="mini" type="text">编辑</el-button>
            <el-button v-if="isDelete" size="mini" type="text">删除</el-button>
          </div>
        </template>
        <!-- 其他自定义插槽，显示原始值 -->
        <template v-else>
          <span v-if="item.prop && scope.row[item.prop] !== undefined">
            {{ scope.row[item.prop] }}
          </span>
        </template>
      </template>
    </hy-table>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, watch, useSlots } from 'vue'
import type { PropType } from 'vue'
import { useStore } from '@/store'
import HyTable from '@/base-ui/table'
import type { IContentTableConfig } from '../types'
import { formatUtcString } from '@/utils/date-format'
import { usePermission } from '@/hooks/usePermission'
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
    const slots = useSlots()

    // 0.获取操作的权限
    const isCreate = usePermission(props.pageName, 'create')
    const isUpdate = usePermission(props.pageName, 'update')
    const isDelete = usePermission(props.pageName, 'delete')
    const isQuery = usePermission(props.pageName, 'query')

    // 1.双向绑定pageInfo
    const pageInfo = ref({ currentPage: 0, pageSize: 10 })
    watch(pageInfo, () => getPageData())
    // 2.发送网络请求
    const getPageData = (queryInfo: any = {}) => {
      store.dispatch('system/getPageListAction', {
        pageName: props.pageName,
        queryInfo: {
          offset: pageInfo.value.currentPage * pageInfo.value.pageSize,
          size: pageInfo.value.pageSize,
          ...queryInfo,
        },
      })
    }
    getPageData()
    const dataList = computed(() => store.getters[`system/pageListData`](props.pageName))
    const dataCount = computed(() => store.getters[`system/pageListCount`](props.pageName))

    // 3.提取所有有 slotName 的配置项
    const slotNames = computed(() => {
      return props.contentTableConfig.propList
        .filter((item) => item.slotName)
        .map((item) => ({
          slotName: item.slotName!,
          prop: item.prop,
        }))
    })

    // 4.过滤出需要默认插槽的项（父组件未传递的）
    const defaultSlotNames = computed(() => {
      return slotNames.value.filter((item) => !slots[item.slotName])
    })

    return {
      dataList,
      dataCount,
      pageInfo,
      formatUtcString,
      getPageData,
      defaultSlotNames,
      isCreate,
      isUpdate,
      isDelete,
      isQuery,
    }
  },
})
</script>

<style scoped></style>
