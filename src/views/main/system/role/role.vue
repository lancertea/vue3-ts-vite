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
import { defineComponent, computed, ref } from 'vue'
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
    const [pageModalRef, defaultInfo, handleNewClick, handleEditClick] = usePageModal(
      () => {},
      () => {},
    )
    const handleCheckChange = (data1: any, data2: any) => {
      const checkedKeys = data2.checkedKeys
      const halfCheckedKeys = data2.halfCheckedKeys
      const menuList = [...checkedKeys, ...halfCheckedKeys]
      otherInfo.value = { menuList }
      console.log(otherInfo.value)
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
    }
  },
})
</script>

<style scoped>
.menu-tree {
  margin-left: 25px;
}
</style>
