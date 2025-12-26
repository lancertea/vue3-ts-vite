import type { MenuItem } from './types'
export const userMenus: MenuItem[] = [
  // 1. 系统总览
  {
    id: 1,
    name: '系统总览',
    icon: 'el-icon-monitor',
    type: 1,
    url: '/main/analysis',
    children: [
      {
        id: 11,
        name: '核心技术',
        url: '/main/analysis/overview',
        icon: 'el-icon-data-analysis',
        type: 2,
      },
      {
        id: 12,
        name: '商品统计',
        url: '/main/analysis/dashboard',
        icon: 'el-icon-user-solid',
        type: 2,
      },
    ],
  },
  // 2. 系统管理（二级菜单，可展开）
  {
    id: 2,
    name: '系统管理',
    icon: 'el-icon-setting',
    type: 1,
    url: '/main/system',
    children: [
      {
        id: 21,
        name: '用户管理',
        url: '/main/system/user',
        icon: 'el-icon-user',
        type: 2,
      },
      {
        id: 22,
        name: '部门管理',
        url: '/main/system/department',
        icon: 'el-icon-office-building',
        type: 2,
      },
      {
        id: 23,
        name: '菜单管理',
        url: '/main/system/menu',
        icon: 'el-icon-menu',
        type: 2,
      },
      {
        id: 24,
        name: '角色管理',
        url: '/main/system/role',
        icon: 'el-icon-connection',
        type: 2,
      },
    ],
  },

  // 3. 商品中心（二级菜单）
  {
    id: 3,
    name: '商品中心',
    icon: 'el-icon-shopping-cart',
    url: '/main/product',
    type: 1,
    children: [
      {
        id: 31,
        name: '商品类别',
        url: '/main/product/category',
        icon: 'el-icon-folder',
        type: 2,
      },
      {
        id: 32,
        name: '商品信息',
        url: '/main/product/good',
        icon: 'el-icon-document',
        type: 2,
      },
    ],
  },

  // 4. 随便聊聊（二级菜单）
  {
    id: 4,
    name: '随便聊聊',
    url: '/main/story',
    icon: 'el-icon-chat-dot-round',
    type: 1,
    children: [
      {
        id: 41,
        name: '你的故事',
        url: '/main/story/chat',
        icon: 'el-icon-notebook',
        type: 2,
      },
      {
        id: 42,
        name: '故事列表',
        url: '/main/story/list',
        icon: 'el-icon-list',
        type: 2,
      },
    ],
  },
]
