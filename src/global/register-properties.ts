import type { App } from 'vue'

import { formatUtcString } from '@/utils/date-format'

export default function registerProperties(app: App) {
  app.config.globalProperties.$filters = {
    formatTime(value: string, format: string = 'YYYY-MM-DD HH:mm:ss') {
      return formatUtcString(value, format)
    },
  }
}
