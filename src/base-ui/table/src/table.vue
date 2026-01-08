<template>
  <div class="hy-table">
    <div class="header">
      <slot name="header">
        <div class="title">
          {{ title }}
        </div>
        <div class="handler">
          <slot name="headerHandler"></slot>
        </div>
      </slot>
    </div>
    <el-table
      :data="listData"
      border
      style="width: 100%"
      @selection-change="handleSelectionChange"
      :row-key="childrenProps?.rowKey || 'id'"
      :tree-props="childrenProps?.treeProp"
    >
      <el-table-column
        v-if="showSelectColumn"
        type="selection"
        align="center"
        width="60"
      ></el-table-column>
      <el-table-column
        v-if="showIndexColumn"
        type="index"
        label="序号"
        align="center"
        width="80"
      ></el-table-column>
      <template v-for="propItem in propList" :key="propItem.prop">
        <el-table-column v-bind="propItem" align="center">
          <template #default="scope">
            <slot :name="propItem.slotName" :row="scope.row">
              {{ propItem.prop ? scope.row[propItem.prop] : '' }}
            </slot>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <div v-if="showFooter" class="footer">
      <slot name="footer">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageInfo.currentPage + 1"
          :page-sizes="[10, 20, 30, 50]"
          :page-size="pageInfo.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="listCount"
        >
        </el-pagination>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { ITableColumn } from '../types'

export default defineComponent({
  props: {
    title: {
      type: String,
      default: '',
    },
    listData: {
      type: Array,
      required: true,
    },
    listCount: {
      type: Number,
      required: true,
    },
    pageInfo: {
      type: Object,
      required: true,
      default: () => ({ currentPage: 0, pageSize: 10 }),
    },
    propList: {
      type: Array as PropType<ITableColumn[]>,
      required: true,
    },
    showSelectColumn: {
      type: Boolean,
      default: false,
    },
    showIndexColumn: {
      type: Boolean,
      default: false,
    },
    childrenProps: {
      type: Object,
      default: () => ({}),
    },
    showFooter: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['selectionChange', 'update:pageInfo'],
  setup(props, { emit }) {
    const handleSelectionChange = (value: any) => {
      emit('selectionChange', value)
    }
    const handleSizeChange = (size: number) => {
      emit('update:pageInfo', { ...props.pageInfo, pageSize: size })
    }
    const handleCurrentChange = (currentPage: number) => {
      // Element Plus pagination 从 1 开始，需要转换为从 0 开始
      emit('update:pageInfo', { ...props.pageInfo, currentPage: currentPage - 1 })
    }
    return { handleSelectionChange, handleSizeChange, handleCurrentChange }
  },
})
</script>

<style scoped lang="scss">
.header {
  display: flex;
  height: 45px;
  padding: 0 5px;
  align-items: center;
  justify-content: space-between;
  .title {
    font-size: 20px;
    font-weight: 700;
  }
  .handler {
    align-items: center;
  }
}
.footer {
  margin-top: 20px;
  padding: 20px 0;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  background-color: #fafafa;
  border-radius: 4px;

  .el-pagination {
    :deep(.el-pagination__total) {
      font-weight: 400;
      color: #606266;
      margin-right: 20px;
      font-size: 14px;
    }

    :deep(.el-pagination__sizes) {
      margin-right: 20px;
      .el-select {
        .el-input__inner {
          border-radius: 4px;
          border: 1px solid #dcdfe6;
          transition: all 0.3s;
          &:hover {
            border-color: #c0c4cc;
          }
          &:focus {
            border-color: #409eff;
          }
        }
      }
    }

    :deep(.btn-prev),
    :deep(.btn-next) {
      border-radius: 4px;
      margin: 0 2px;
      min-width: 32px;
      height: 32px;
      line-height: 32px;
      border: 1px solid #dcdfe6;
      background-color: #fff;
      transition: all 0.3s;
      &:hover:not(.disabled) {
        color: #409eff;
        border-color: #409eff;
      }
      &.disabled {
        color: #c0c4cc;
        cursor: not-allowed;
      }
    }

    :deep(.el-pager) {
      li {
        border-radius: 4px;
        margin: 0 2px;
        min-width: 32px;
        height: 32px;
        line-height: 32px;
        border: 1px solid #dcdfe6;
        background-color: #fff;
        transition: all 0.3s;
        &:hover:not(.is-active) {
          color: #409eff;
          border-color: #409eff;
        }
        &.is-active {
          background-color: #409eff;
          border-color: #409eff;
          color: #fff;
          font-weight: 500;
        }
      }
    }

    :deep(.el-pagination__jump) {
      margin-left: 20px;
      color: #606266;
      font-size: 14px;
      .el-input {
        .el-input__inner {
          border-radius: 4px;
          width: 50px;
          height: 32px;
          text-align: center;
          border: 1px solid #dcdfe6;
          transition: all 0.3s;
          &:hover {
            border-color: #c0c4cc;
          }
          &:focus {
            border-color: #409eff;
          }
        }
      }
    }
  }
}
</style>
