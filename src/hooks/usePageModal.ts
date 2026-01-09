import { ref, type Ref } from 'vue'
import PageModal from '@/components/page-modal'

type CallbackFn = () => void

export function usePageModal(
  newCb?: CallbackFn,
  editCb?: CallbackFn,
): [
  Ref<InstanceType<typeof PageModal> | undefined>,
  Ref<Record<string, any>>,
  () => void,
  (item: any) => void,
] {
  const pageModalRef = ref<InstanceType<typeof PageModal>>()
  const defaultInfo = ref({})
  const handleNewData = () => {
    defaultInfo.value = {}
    if (pageModalRef.value) {
      pageModalRef.value.dialogVisible = true
    }
    newCb?.()
  }
  const handleEditData = (item: any) => {
    defaultInfo.value = { ...item }
    if (pageModalRef.value) {
      pageModalRef.value.dialogVisible = true
    }
    editCb?.()
  }
  return [pageModalRef, defaultInfo, handleNewData, handleEditData]
}
