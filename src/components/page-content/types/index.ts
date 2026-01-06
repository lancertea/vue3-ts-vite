import type { ITableColumn } from '@/base-ui/table/types'

export interface IContentTableConfig {
  title: string
  propList: ITableColumn[]
  showIndexColumn?: boolean
  showSelectColumn?: boolean
}
