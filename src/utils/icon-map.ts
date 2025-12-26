/**
 * Element UI 类名到 Element Plus 图标组件的映射
 * 将旧的 el-icon-xxx 类名转换为对应的图标组件名
 */
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// Element UI 类名到 Element Plus 图标组件名的映射
const iconMap: Record<string, string> = {
  'el-icon-monitor': 'Monitor',
  'el-icon-setting': 'Setting',
  'el-icon-user': 'User',
  'el-icon-user-solid': 'UserFilled',
  'el-icon-office-building': 'OfficeBuilding',
  'el-icon-menu': 'Menu',
  'el-icon-connection': 'Connection',
  'el-icon-shopping-cart': 'ShoppingCart',
  'el-icon-goods': 'Goods',
  'el-icon-folder': 'Folder',
  'el-icon-document': 'Document',
  'el-icon-chat-dot-round': 'ChatDotRound',
  'el-icon-chat-line-round': 'ChatLineRound',
  'el-icon-collection-tag': 'CollectionTag',
  'el-icon-data-analysis': 'DataAnalysis',
  'el-icon-notebook': 'Notebook',
  'el-icon-list': 'List',
}

/**
 * 根据 Element UI 类名获取对应的 Element Plus 图标组件
 * @param iconClass Element UI 图标类名，如 'el-icon-monitor'
 * @returns Element Plus 图标组件，如果找不到则返回 null
 */
export function getIconComponent(iconClass: string | undefined) {
  if (!iconClass) return null

  const componentName = iconMap[iconClass]
  if (!componentName) {
    console.warn(`未找到图标映射: ${iconClass}`)
    return null
  }

  return (ElementPlusIconsVue as any)[componentName] || null
}

/**
 * 获取所有可用的图标映射
 */
export function getIconMap() {
  return iconMap
}
