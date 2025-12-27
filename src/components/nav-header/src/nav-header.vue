<template>
  <div class="nav-header">
    <el-icon class="fold-menu" @click="handleFoldClick">
      <Expand v-if="isFold" />
      <Fold v-else />
    </el-icon>
    <div class="content">
      <hy-breadcrumb :breadcrumbs="breadcrumbs" />
      <user-info />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue'
import { Fold, Expand } from '@element-plus/icons-vue'
import UserInfo from './user-info.vue'
import HyBreadcrumb from '@/base-ui/breadcurmb'
import { pathMapBreadcrumbs } from '@/utils/map-menu'
import { useStore } from '@/store'
import { useRouter } from 'vue-router'
export default defineComponent({
  name: 'NavHeader',
  components: { Fold, Expand, UserInfo, HyBreadcrumb },
  emits: ['foldChange'],
  setup(_, { emit }) {
    const isFold = ref(false)
    const store = useStore()
    const router = useRouter()

    const handleFoldClick = () => {
      isFold.value = !isFold.value
      emit('foldChange', isFold.value)
    }

    const breadcrumbs = computed(() => {
      return pathMapBreadcrumbs(store.state.login.userMenus, router.currentRoute.value.path)
    })

    return {
      isFold,
      handleFoldClick,
      breadcrumbs,
    }
  },
})
</script>

<style scoped lang="scss">
.nav-header {
  display: flex;
  width: 100%;
  .fold-menu {
    font-size: 30px;
    cursor: pointer;
  }
  .content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 1;
    padding: 0 20px;
  }
}
</style>
