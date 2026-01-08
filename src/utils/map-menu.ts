import type { RouteRecordRaw } from 'vue-router'
import type { IBreadcrumb } from '@/base-ui/breadcurmb/types/index'
let firstMenu: any = null
export function mapMenuToRoutes(userMenus: any[]): RouteRecordRaw[] {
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
        // 只选择有有效 url 的菜单作为 firstMenu
        if (!firstMenu && menu.url) {
          firstMenu = menu
        }
      }
    }
  }
  _recursiveGetRoutes(userMenus)
  return routes
}
export function pathMapBreadcrumbs(userMenus: any[], currentPath: string) {
  const breadcrumbs: IBreadcrumb[] = []
  pathMapToMenu(userMenus, currentPath, breadcrumbs)
  return breadcrumbs
}

export function pathMapToMenu(
  userMenus: any[],
  currentPath: string,
  breadcrumbs?: IBreadcrumb[],
): any {
  for (const menu of userMenus) {
    if (menu.type === 1) {
      const findMenu = pathMapToMenu(menu?.children ?? [], currentPath)
      if (findMenu) {
        breadcrumbs?.push({ name: menu.name })
        breadcrumbs?.push({ name: findMenu.name })
        return findMenu
      }
    } else if (menu.type === 2 && menu.url === currentPath) {
      return menu
    }
  }
}

export function mapMenuToPermissions(userMenus: any[]): string[] {
  const permissions: string[] = []
  const _recursiveGetPermissions = (menus: any[]) => {
    for (const menu of menus) {
      if (menu.type === 1 || menu.type === 2) {
        _recursiveGetPermissions(menu?.children ?? [])
      }
      if (menu.type === 3) {
        permissions.push(menu.permission)
      }
    }
  }
  _recursiveGetPermissions(userMenus)
  return permissions
}

export { firstMenu }
