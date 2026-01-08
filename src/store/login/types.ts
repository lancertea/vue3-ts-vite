export interface ILoginState {
  token: string
  userInfo: any
  userMenus: MenuItem[]
  permissions: string[]
}

export interface MenuItem {
  id: number
  name: string
  url: string
  icon?: string // 可选图标类名
  type: 1 | 2 // 1: 子菜单（可展开），2: 一级菜单（不可展开）
  children?: MenuItem[] // 只有 type=1 时才有 children
}
