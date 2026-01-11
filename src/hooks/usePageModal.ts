import { ref, type Ref } from 'vue'
import PageModal from '@/components/page-modal'

type NewCallbackFn = () => void
type EditCallbackFn = (item: any) => void

export function usePageModal(
  newCb?: NewCallbackFn,
  editCb?: EditCallbackFn,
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
    editCb?.(item)
  }
  return [pageModalRef, defaultInfo, handleNewData, handleEditData]
}
