import type { RouteRecordRaw } from 'vue-router'
export default function mapMenuToRoutes(userMenus: any[]): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []
  // 1.先去加载默认所有的routes

  // const localRoutes = require.context('../router/main', true, /\.ts$/)
  // localRoutes.keys().forEach((key) => {
  //  const route = require('../router/main' + key.replace('./', '/'))
  //   routes.push(route.default)
  // })
  const localRoutes = import.meta.glob('../router/main/**/*.ts', { eager: true })
  Object.values(localRoutes).forEach((module: any) => {
    routes.push(module.default)
  })

  // 2.再根据菜单去匹配正确的routes
  const _recursiveGetRoutes = (menus: any[]) => {
    for (const menu of menus) {
      if (menu.type === 1) {
        _recursiveGetRoutes(menu.children)
      } else if (menu.type === 2) {
        const route = routes.find((route) => route.path === menu.url)
        if (route) {
          routes.push(route)
        }
      }
    }
  }
  _recursiveGetRoutes(userMenus)
  return routes
}
