<template>
  <div class="role">
    <page-search :searchFormConfig="searchFormConfig"></page-search>
    <page-content
      :contentTableConfig="contentTableConfig"
      pageName="role"
      @newBtnClick="handleNewClick"
      @editBtnClick="handleEditClick"
    ></page-content>
    <page-modal
      ref="pageModalRef"
      pageName="role"
      :modalConfig="modalConfig"
      :defaultInfo="defaultInfo"
      :otherInfo="otherInfo"
    >
      <div class="menu-tree">
        <el-tree
          ref="elTreeRef"
          :data="menus"
          show-checkbox
          node-key="id"
          :props="{ children: 'children', label: 'name' }"
          @check="handleCheckChange"
        >
        </el-tree>
      </div>
    </page-modal>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, nextTick } from 'vue'
import { useStore } from '@/store'
import { PageSearch } from '@/components/page-search'
import PageContent from '@/components/page-content'
import PageModal from '@/components/page-modal'

import { searchFormConfig } from './config/search.config'
import { contentTableConfig } from './config/content.config'
import { modalConfig } from './config/modal.config'
import { usePageModal } from '@/hooks/usePageModal'
export default defineComponent({
  name: 'role',
  components: {
    PageContent,
    PageSearch,
    PageModal,
  },
  setup() {
    const otherInfo = ref({})
    const store = useStore()
    const menus = computed(() => store.state.entireMenu)
    // 1.处理pageModal的hook
    const elTreeRef = ref()

    // 设置树选中状态的函数
    const setTreeCheckedKeys = (menuList: number[] = []) => {
      nextTick(() => {
        if (elTreeRef.value) {
          elTreeRef.value.setCheckedKeys(menuList, false)
          otherInfo.value = { menuList }
        }
      })
    }

    // 新建时的回调
    const newCallback = () => {
      // 新建时清空树的选择
      setTreeCheckedKeys([])
    }

    // 编辑时的回调（在对话框打开前调用，但树可能还没渲染）
    const editCallback = (item: any) => {
      // 这里先不设置，等对话框打开后再设置（由 watch 处理）
      // 但可以提前设置 otherInfo
      const menuList = Array.isArray(item.menuList) ? item.menuList : []
      otherInfo.value = { menuList }
      setTreeCheckedKeys(menuList)
    }

    const [pageModalRef, defaultInfo, handleNewClick, handleEditClick] = usePageModal(
      newCallback,
      editCallback,
    )

    const handleCheckChange = (data1: any, data2: any) => {
      const checkedKeys = data2.checkedKeys
      const halfCheckedKeys = data2.halfCheckedKeys
      const menuList = [...checkedKeys, ...halfCheckedKeys]
      otherInfo.value = { menuList }
    }

    return {
      searchFormConfig,
      contentTableConfig,
      modalConfig,
      menus,
      pageModalRef,
      defaultInfo,
      handleNewClick,
      handleEditClick,
      otherInfo,
      handleCheckChange,
      elTreeRef,
    }
  },
})
</script>

<style scoped>
.menu-tree {
  margin-left: 25px;
}
</style>
