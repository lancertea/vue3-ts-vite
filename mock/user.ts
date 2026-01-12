import { resultError, resultSuccess } from './utils/_util'

// 可修改的数据存储
let userListData: any[] = []
let roleListData: any[] = []
let goodsListData: any[] = []
let menuListData: any[] = []
let departmentListData: any[] = []

// 初始化数据存储
function initDataStore() {
  if (userListData.length === 0) {
    userListData = createUserPageList()
  }
  if (roleListData.length === 0) {
    roleListData = createRolePageList()
  }
  if (goodsListData.length === 0) {
    goodsListData = createGoodsPageList()
  }
  if (menuListData.length === 0) {
    menuListData = createMenuPageList()
  }
  if (departmentListData.length === 0) {
    departmentListData = createDepartmentPageList()
  }
}

// 初始化数据
initDataStore()

/**
 * 模拟后台接口
 */
export default [
  // user login
  {
    url: '/api/login',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { name, password } = body
      const checkUser = createFakeUserList().find(
        (item) => item.username === name && password === item.password,
      )
      // 返回登录失败
      if (!checkUser) {
        return resultError('Incorrect account or password！')
      }
      const { id, username, token } = checkUser
      // 返回登录成功
      return resultSuccess({
        id,
        name: username,
        token,
      })
    },
  },
  // user info
  {
    url: '/api/users/:id',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统一返回用户信息，包装在 resultSuccess 中保持一致性
      return resultSuccess(createUserInfo())
    },
  },
  // user menu (根据角色ID返回该角色的菜单列表)
  {
    url: '/api/role/:id/menu',
    timeout: 1000,
    method: 'get',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid role ID')
      }
      // 根据角色ID查找角色信息
      const role = roleListData.find((r) => r.id === Number(id))
      if (!role) {
        return resultError('Role not found')
      }
      // 如果角色有 menuList，根据 menuList 过滤菜单
      if (role.menuList && Array.isArray(role.menuList) && role.menuList.length > 0) {
        const allMenus = createMenuPageList()
        // 递归过滤菜单，只返回 menuList 中包含的菜单
        const filterMenus = (menus: any[]): any[] => {
          return menus
            .filter((menu) => role.menuList.includes(menu.id))
            .map((menu) => {
              const filteredMenu = { ...menu }
              if (menu.children && Array.isArray(menu.children)) {
                filteredMenu.children = filterMenus(menu.children)
              }
              return filteredMenu
            })
        }
        const filteredMenus = filterMenus(allMenus)
        return resultSuccess(filteredMenus)
      }
      // 如果没有 menuList，返回空数组
      return resultSuccess([])
    },
  },
  // user list (page list data)
  {
    url: '/api/user/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, cellphone, realname, enable } = body || {}
      const allUsers = userListData

      // 过滤数据
      let filteredUsers = allUsers
      if (name) {
        filteredUsers = filteredUsers.filter((user) => user.name.includes(name))
      }
      if (cellphone) {
        filteredUsers = filteredUsers.filter((user) =>
          String(user.cellphone).includes(String(cellphone)),
        )
      }
      if (realname) {
        filteredUsers = filteredUsers.filter((user) => user.realname.includes(realname))
      }
      if (enable !== undefined && enable !== null && enable !== '') {
        filteredUsers = filteredUsers.filter((user) => user.enable === enable)
      }

      // 分页
      const totalCount = filteredUsers.length
      const start = offset
      const end = offset + size
      const list = filteredUsers.slice(start, end)

      return resultSuccess({
        list,
        totalCount,
      })
    },
  },
  // role list (page list data)
  {
    url: '/api/role/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, intro } = body || {}
      const allRoles = roleListData

      // 过滤数据
      let filteredRoles = allRoles
      if (name) {
        filteredRoles = filteredRoles.filter((role) => role.name.includes(name))
      }
      if (intro) {
        filteredRoles = filteredRoles.filter((role) => role.intro.includes(intro))
      }

      // 分页
      const totalCount = filteredRoles.length
      const start = offset
      const end = offset + size
      const list = filteredRoles.slice(start, end)

      return resultSuccess({
        list,
        totalCount,
      })
    },
  },
  // goods list (page list data)
  {
    url: '/api/goods/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, status, address } = body || {}
      const allGoods = createGoodsPageList()

      // 过滤数据
      let filteredGoods = allGoods
      if (name) {
        filteredGoods = filteredGoods.filter((goods) => goods.name.includes(name))
      }
      if (status !== undefined && status !== null && status !== '') {
        filteredGoods = filteredGoods.filter((goods) => goods.status === status)
      }
      if (address) {
        filteredGoods = filteredGoods.filter((goods) => goods.address.includes(address))
      }

      // 分页
      const totalCount = filteredGoods.length
      const start = offset
      const end = offset + size
      const list = filteredGoods.slice(start, end)

      return resultSuccess({
        list,
        totalCount,
      })
    },
  },
  // menu list (page list data)
  {
    url: '/api/menu/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, type, url } = body || {}
      const allMenus = menuListData

      // 过滤数据
      let filteredMenus = allMenus
      if (name) {
        filteredMenus = filteredMenus.filter((menu) => menu.name.includes(name))
      }
      if (type !== undefined && type !== null && type !== '') {
        filteredMenus = filteredMenus.filter((menu) => menu.type === type)
      }
      if (url) {
        filteredMenus = filteredMenus.filter((menu) => menu.url && menu.url.includes(url))
      }

      // 分页
      const totalCount = filteredMenus.length
      const start = offset
      const end = offset + size
      const list = filteredMenus.slice(start, end)

      return resultSuccess({
        list,
        totalCount,
      })
    },
  },
  // department list (page list data)
  {
    url: '/api/department/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, leader, parentId } = body || {}
      const allDepartments = departmentListData

      // 过滤数据
      let filteredDepartments = allDepartments
      if (name) {
        filteredDepartments = filteredDepartments.filter((dept) => dept.name.includes(name))
      }
      if (leader) {
        filteredDepartments = filteredDepartments.filter((dept) => dept.leader?.includes(leader))
      }
      if (parentId !== undefined && parentId !== null && parentId !== '') {
        filteredDepartments = filteredDepartments.filter((dept) => dept.parentId === parentId)
      }

      // 分页
      const totalCount = filteredDepartments.length
      const start = offset
      const end = offset + size
      const list = filteredDepartments.slice(start, end)

      return resultSuccess({
        list,
        totalCount,
      })
    },
  },
  // delete user
  {
    url: '/api/user/:id',
    timeout: 1000,
    method: 'delete',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      // 真正删除数据
      const index = userListData.findIndex((item) => item.id === Number(id))
      if (index !== -1) {
        userListData.splice(index, 1)
      }
      return resultSuccess({ message: '删除成功' })
    },
  },
  // create user
  {
    url: '/api/user',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      // 真正创建数据
      const newUser = {
        ...body,
        id: Date.now(), // 生成新ID
        createAt: new Date().toISOString(),
        updateAt: new Date().toISOString(),
      }
      userListData.push(newUser)
      return resultSuccess(newUser)
    },
  },
  // edit user
  {
    url: '/api/user/:id',
    timeout: 1000,
    method: 'patch',
    response: ({ url, body }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      // 真正更新数据
      const index = userListData.findIndex((item) => item.id === Number(id))
      if (index === -1) {
        return resultError('User not found')
      }
      const updatedUser = {
        ...userListData[index],
        ...body,
        id: Number(id),
        updateAt: new Date().toISOString(),
      }
      userListData[index] = updatedUser
      return resultSuccess(updatedUser)
    },
  },
  // delete role
  {
    url: '/api/role/:id',
    timeout: 1000,
    method: 'delete',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = roleListData.findIndex((item) => item.id === Number(id))
      if (index !== -1) {
        roleListData.splice(index, 1)
      }
      return resultSuccess({ message: '删除成功' })
    },
  },
  // create role
  {
    url: '/api/role',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const newRole = {
        ...body,
        id: Date.now(),
        createAt: new Date().toISOString(),
        updateAt: new Date().toISOString(),
      }
      roleListData.push(newRole)
      return resultSuccess(newRole)
    },
  },
  // edit role
  {
    url: '/api/role/:id',
    timeout: 1000,
    method: 'patch',
    response: ({ url, body }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = roleListData.findIndex((item) => item.id === Number(id))
      if (index === -1) {
        return resultError('Role not found')
      }
      const updatedRole = {
        ...roleListData[index],
        ...body,
        id: Number(id),
        updateAt: new Date().toISOString(),
      }
      roleListData[index] = updatedRole
      return resultSuccess(updatedRole)
    },
  },
  // delete goods
  {
    url: '/api/goods/:id',
    timeout: 1000,
    method: 'delete',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = goodsListData.findIndex((item) => item.id === Number(id))
      if (index !== -1) {
        goodsListData.splice(index, 1)
      }
      return resultSuccess({ message: '删除成功' })
    },
  },
  // create goods
  {
    url: '/api/goods',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const newGoods = {
        ...body,
        id: Date.now(),
        createAt: new Date().toISOString(),
        updateAt: new Date().toISOString(),
      }
      goodsListData.push(newGoods)
      return resultSuccess(newGoods)
    },
  },
  // edit goods
  {
    url: '/api/goods/:id',
    timeout: 1000,
    method: 'patch',
    response: ({ url, body }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = goodsListData.findIndex((item) => item.id === Number(id))
      if (index === -1) {
        return resultError('Goods not found')
      }
      const updatedGoods = {
        ...goodsListData[index],
        ...body,
        id: Number(id),
        updateAt: new Date().toISOString(),
      }
      goodsListData[index] = updatedGoods
      return resultSuccess(updatedGoods)
    },
  },
  // delete menu
  {
    url: '/api/menu/:id',
    timeout: 1000,
    method: 'delete',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      // 递归删除菜单及其子菜单
      const removeMenu = (menuId: number) => {
        const index = menuListData.findIndex((item) => item.id === menuId)
        if (index !== -1) {
          const menu = menuListData[index]
          // 如果有子菜单，先递归删除子菜单
          if (menu.children && Array.isArray(menu.children)) {
            menu.children.forEach((child: any) => {
              removeMenu(child.id)
            })
          }
          menuListData.splice(index, 1)
        }
        // 同时删除所有 parentId 匹配的子菜单
        const children = menuListData.filter((item) => item.parentId === menuId)
        children.forEach((child) => {
          removeMenu(child.id)
        })
      }
      removeMenu(Number(id))
      return resultSuccess({ message: '删除成功' })
    },
  },
  // create menu
  {
    url: '/api/menu',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const newMenu = {
        ...body,
        id: Date.now(),
        createAt: new Date().toISOString(),
        updateAt: new Date().toISOString(),
      }
      menuListData.push(newMenu)
      return resultSuccess(newMenu)
    },
  },
  // edit menu
  {
    url: '/api/menu/:id',
    timeout: 1000,
    method: 'patch',
    response: ({ url, body }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = menuListData.findIndex((item) => item.id === Number(id))
      if (index === -1) {
        return resultError('Menu not found')
      }
      const updatedMenu = {
        ...menuListData[index],
        ...body,
        id: Number(id),
        updateAt: new Date().toISOString(),
      }
      menuListData[index] = updatedMenu
      return resultSuccess(updatedMenu)
    },
  },
  // delete department
  {
    url: '/api/department/:id',
    timeout: 1000,
    method: 'delete',
    response: ({ url }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      // 递归删除部门及其子部门
      const removeDepartment = (deptId: number) => {
        const index = departmentListData.findIndex((item) => item.id === deptId)
        if (index !== -1) {
          const dept = departmentListData[index]
          // 如果有子部门，先递归删除子部门
          if (dept.children && Array.isArray(dept.children)) {
            dept.children.forEach((child: any) => {
              removeDepartment(child.id)
            })
          }
          departmentListData.splice(index, 1)
        }
        // 同时删除所有 parentId 匹配的子部门
        const children = departmentListData.filter((item) => item.parentId === deptId)
        children.forEach((child) => {
          removeDepartment(child.id)
        })
      }
      removeDepartment(Number(id))
      return resultSuccess({ message: '删除成功' })
    },
  },
  // create department
  {
    url: '/api/department',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const newDepartment = {
        ...body,
        id: Date.now(),
        createAt: new Date().toISOString(),
        updateAt: new Date().toISOString(),
      }
      departmentListData.push(newDepartment)
      return resultSuccess(newDepartment)
    },
  },
  // edit department
  {
    url: '/api/department/:id',
    timeout: 1000,
    method: 'patch',
    response: ({ url, body }) => {
      const id = url.split('/').pop()
      if (!id) {
        return resultError('Invalid ID')
      }
      const index = departmentListData.findIndex((item) => item.id === Number(id))
      if (index === -1) {
        return resultError('Department not found')
      }
      const updatedDepartment = {
        ...departmentListData[index],
        ...body,
        id: Number(id),
        updateAt: new Date().toISOString(),
      }
      departmentListData[index] = updatedDepartment
      return resultSuccess(updatedDepartment)
    },
  },
  // dashboard: category goods count
  {
    url: '/api/goods/category/count',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统计每个分类的商品数量
      const categoryMap = new Map<number, { name: string; goodsCount: number }>()
      const categoryNameMap: Record<number, string> = {
        1: '上衣',
        2: '裤子',
        3: '鞋子',
        4: '厨具',
        5: '家具',
        6: '床上用品',
        7: '数码',
        8: '家电',
        9: '食品',
        10: '图书',
      }

      goodsListData.forEach((goods) => {
        const categoryId = goods.categoryId
        const categoryName = categoryNameMap[categoryId] || `分类${categoryId}`
        if (categoryMap.has(categoryId)) {
          const item = categoryMap.get(categoryId)!
          item.goodsCount += 1
        } else {
          categoryMap.set(categoryId, {
            name: categoryName,
            goodsCount: 1,
          })
        }
      })

      const result = Array.from(categoryMap.values())
      return resultSuccess(result)
    },
  },
  // dashboard: category goods sale
  {
    url: '/api/goods/category/sale',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统计每个分类的商品销量
      const categoryMap = new Map<number, { name: string; goodsCount: number }>()
      const categoryNameMap: Record<number, string> = {
        1: '上衣',
        2: '裤子',
        3: '鞋子',
        4: '厨具',
        5: '家具',
        6: '床上用品',
        7: '数码',
        8: '家电',
        9: '食品',
        10: '图书',
      }

      goodsListData.forEach((goods) => {
        const categoryId = goods.categoryId
        const categoryName = categoryNameMap[categoryId] || `分类${categoryId}`
        const saleCount = goods.saleCount || 0
        if (categoryMap.has(categoryId)) {
          const item = categoryMap.get(categoryId)!
          item.goodsCount += saleCount
        } else {
          categoryMap.set(categoryId, {
            name: categoryName,
            goodsCount: saleCount,
          })
        }
      })

      const result = Array.from(categoryMap.values())
      return resultSuccess(result)
    },
  },
  // dashboard: category goods favor
  {
    url: '/api/goods/category/favor',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统计每个分类的商品收藏数
      const categoryMap = new Map<number, { name: string; goodsFavor: number }>()
      const categoryNameMap: Record<number, string> = {
        1: '上衣',
        2: '裤子',
        3: '鞋子',
        4: '厨具',
        5: '家具',
        6: '床上用品',
        7: '数码',
        8: '家电',
        9: '食品',
        10: '图书',
      }

      goodsListData.forEach((goods) => {
        const categoryId = goods.categoryId
        const categoryName = categoryNameMap[categoryId] || `分类${categoryId}`
        const favorCount = goods.favorCount || 0
        if (categoryMap.has(categoryId)) {
          const item = categoryMap.get(categoryId)!
          item.goodsFavor += favorCount
        } else {
          categoryMap.set(categoryId, {
            name: categoryName,
            goodsFavor: favorCount,
          })
        }
      })

      const result = Array.from(categoryMap.values())
      return resultSuccess(result)
    },
  },
  // dashboard: address goods sale
  {
    url: '/api/goods/address/sale',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统计每个地址的商品销量
      const addressMap = new Map<string, { address: string; count: number }>()

      goodsListData.forEach((goods) => {
        const address = goods.address || '未知'
        const saleCount = goods.saleCount || 0
        if (addressMap.has(address)) {
          const item = addressMap.get(address)!
          item.count += saleCount
        } else {
          addressMap.set(address, {
            address: address,
            count: saleCount,
          })
        }
      })

      const result = Array.from(addressMap.values())
      return resultSuccess(result)
    },
  },
] as any

function createFakeUserList() {
  return [
    {
      id: 1,
      username: 'lancer',
      password: '123456',
      token: 'eycoderwhyp8',
    },
    {
      id: 2,
      username: 'liujun',
      password: '123456',
      token: 'eycoderwhyp8',
    },
  ]
}

function createUserInfo() {
  return {
    id: 1,
    name: 'lancer',
    realname: 'lancer-m',
    cellphone: 18812345678,
    enable: 1,
    createAt: '2021-01-02T10:20:26.000Z',
    updateAt: '2021-01-03T04:50:13.000Z',
    role: {
      id: 1,
      name: '超级管理员',
      intro: '所有权限',
      createAt: '2021-01-02T10:01:52.000Z',
      updateAt: '2021-01-02T10:01:52.000Z',
    },
    department: {
      id: 1,
      name: '总裁办',
      parentId: null,
      createAt: '2021-01-02T10:03:09.000Z',
      updateAt: '2021-01-05T08:25:46.000Z',
      leader: 'lancer-m',
    },
  }
}

function createUserPageList() {
  return [
    {
      id: 1,
      name: 'lancer',
      realname: 'lancer-m',
      cellphone: 18812345678,
      enable: 1,
      departmentId: 1,
      roleId: 1,
      createAt: '2021-01-02T10:20:26.000Z',
      updateAt: '2021-01-03T04:50:13.000Z',
    },
    {
      id: 2,
      name: 'liujun',
      realname: 'liujun-m',
      cellphone: 18812345679,
      enable: 1,
      departmentId: 2,
      roleId: 2,
      createAt: '2021-01-02T10:20:26.000Z',
      updateAt: '2021-01-03T04:50:13.000Z',
    },
    {
      id: 3,
      name: 'lucy',
      realname: 'lucy',
      cellphone: 15566668888,
      enable: 1,
      departmentId: 2,
      roleId: 3,
      createAt: '2021-05-02T07:24:12.000Z',
      updateAt: '2021-05-02T07:26:20.000Z',
    },
    {
      id: 4,
      name: 'tom',
      realname: 'tom-smith',
      cellphone: 13912345678,
      enable: 1,
      departmentId: 1,
      roleId: 2,
      createAt: '2021-02-15T08:30:00.000Z',
      updateAt: '2021-02-16T09:15:30.000Z',
    },
    {
      id: 5,
      name: 'alice',
      realname: 'alice-wang',
      cellphone: 18612345678,
      enable: 0,
      departmentId: 3,
      roleId: 3,
      createAt: '2021-03-10T11:20:15.000Z',
      updateAt: '2021-03-12T14:45:20.000Z',
    },
    {
      id: 6,
      name: 'lily',
      realname: 'lily',
      cellphone: 13355556666,
      enable: 1,
      departmentId: 2,
      roleId: 3,
      createAt: '2021-05-02T07:24:12.000Z',
      updateAt: '2021-05-02T07:26:20.000Z',
    },
    {
      id: 7,
      name: 'bob',
      realname: 'bob-johnson',
      cellphone: 15912345678,
      enable: 1,
      departmentId: 1,
      roleId: 1,
      createAt: '2021-04-01T09:00:00.000Z',
      updateAt: '2021-04-02T10:30:00.000Z',
    },
    {
      id: 8,
      name: 'david',
      realname: 'david-lee',
      cellphone: 13712345678,
      enable: 1,
      departmentId: 3,
      roleId: 2,
      createAt: '2021-05-10T12:15:30.000Z',
      updateAt: '2021-05-11T13:20:45.000Z',
    },
    {
      id: 9,
      name: 'emma',
      realname: 'emma-brown',
      cellphone: 13812345678,
      enable: 0,
      departmentId: 2,
      roleId: 3,
      createAt: '2021-06-01T14:30:00.000Z',
      updateAt: '2021-06-02T15:45:00.000Z',
    },
    {
      id: 10,
      name: 'frank',
      realname: 'frank-wilson',
      cellphone: 15012345678,
      enable: 1,
      departmentId: 1,
      roleId: 2,
      createAt: '2021-06-15T16:00:00.000Z',
      updateAt: '2021-06-16T17:15:30.000Z',
    },
    {
      id: 11,
      name: 'grace',
      realname: 'grace-taylor',
      cellphone: 15112345678,
      enable: 1,
      departmentId: 3,
      roleId: 3,
      createAt: '2021-07-01T08:20:15.000Z',
      updateAt: '2021-07-02T09:30:45.000Z',
    },
    {
      id: 12,
      name: 'henry',
      realname: 'henry-martinez',
      cellphone: 15212345678,
      enable: 1,
      departmentId: 2,
      roleId: 1,
      createAt: '2021-07-10T10:45:00.000Z',
      updateAt: '2021-07-11T11:50:30.000Z',
    },
    {
      id: 13,
      name: 'ivy',
      realname: 'ivy-anderson',
      cellphone: 15312345678,
      enable: 0,
      departmentId: 1,
      roleId: 3,
      createAt: '2021-08-01T12:00:00.000Z',
      updateAt: '2021-08-02T13:15:00.000Z',
    },
    {
      id: 14,
      name: 'jack',
      realname: 'jack-thomas',
      cellphone: 15412345678,
      enable: 1,
      departmentId: 3,
      roleId: 2,
      createAt: '2021-08-15T14:30:30.000Z',
      updateAt: '2021-08-16T15:45:15.000Z',
    },
    {
      id: 15,
      name: 'kate',
      realname: 'kate-jackson',
      cellphone: 15612345678,
      enable: 1,
      departmentId: 2,
      roleId: 3,
      createAt: '2021-09-01T16:00:00.000Z',
      updateAt: '2021-09-02T17:20:30.000Z',
    },
  ]
}

function createDepartmentPageList() {
  return [
    {
      id: 1,
      name: '总裁办',
      parentId: null,
      leader: 'lancer-m',
      createAt: '2021-01-02T10:03:09.000Z',
      updateAt: '2021-01-05T08:25:46.000Z',
    },
    {
      id: 2,
      name: '技术部',
      parentId: 1,
      leader: 'tech-leader',
      createAt: '2021-01-03T09:15:20.000Z',
      updateAt: '2021-01-06T10:30:15.000Z',
    },
    {
      id: 3,
      name: '运营部',
      parentId: 1,
      leader: 'ops-leader',
      createAt: '2021-01-04T08:20:30.000Z',
      updateAt: '2021-01-07T11:45:25.000Z',
    },
    {
      id: 4,
      name: '人事部',
      parentId: 1,
      leader: 'hr-leader',
      createAt: '2021-01-05T10:25:40.000Z',
      updateAt: '2021-01-08T14:20:30.000Z',
    },
    {
      id: 5,
      name: '财务部',
      parentId: 1,
      leader: 'finance-leader',
      createAt: '2021-01-06T11:30:50.000Z',
      updateAt: '2021-01-09T15:35:40.000Z',
    },
    {
      id: 6,
      name: '市场部',
      parentId: 1,
      leader: 'market-leader',
      createAt: '2021-01-07T12:35:00.000Z',
      updateAt: '2021-01-10T16:40:50.000Z',
    },
    {
      id: 7,
      name: '前端组',
      parentId: 2,
      leader: 'frontend-leader',
      createAt: '2021-01-08T13:40:10.000Z',
      updateAt: '2021-01-11T17:45:00.000Z',
    },
    {
      id: 8,
      name: '后端组',
      parentId: 2,
      leader: 'backend-leader',
      createAt: '2021-01-09T14:45:20.000Z',
      updateAt: '2021-01-12T18:50:10.000Z',
    },
    {
      id: 9,
      name: '测试组',
      parentId: 2,
      leader: 'test-leader',
      createAt: '2021-01-10T15:50:30.000Z',
      updateAt: '2021-01-13T19:55:20.000Z',
    },
    {
      id: 10,
      name: '产品组',
      parentId: 2,
      leader: 'product-leader',
      createAt: '2021-01-11T16:55:40.000Z',
      updateAt: '2021-01-14T20:00:30.000Z',
    },
  ]
}

function createRolePageList() {
  return [
    {
      id: 1,
      name: '超级管理员',
      intro: '所有权限',
      menuList: [38, 39, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], // 所有菜单
      createAt: '2021-01-02T10:01:52.000Z',
      updateAt: '2021-01-02T10:01:52.000Z',
    },
    {
      id: 2,
      name: '运营',
      intro: '负责日常运营工作',
      menuList: [38, 39, 6, 7, 8, 9, 10, 11, 12], // 系统总览、商品中心、随便聊聊
      createAt: '2021-01-03T08:15:20.000Z',
      updateAt: '2021-01-05T14:30:10.000Z',
    },
    {
      id: 3,
      name: '人事',
      intro: '负责人事管理工作',
      menuList: [1, 2, 5], // 系统管理 -> 用户管理、部门管理
      createAt: '2021-01-04T09:20:30.000Z',
      updateAt: '2021-01-06T16:45:25.000Z',
    },
    {
      id: 4,
      name: '财务',
      intro: '负责财务相关工作',
      menuList: [38, 39, 11, 12], // 系统总览、数据统计
      createAt: '2021-01-05T10:30:40.000Z',
      updateAt: '2021-01-07T11:20:15.000Z',
    },
    {
      id: 5,
      name: '技术',
      intro: '负责技术开发工作',
      menuList: [1, 2, 3, 4, 5, 6, 7, 8, 11, 12], // 系统管理、商品中心、数据统计
      createAt: '2021-01-06T11:40:50.000Z',
      updateAt: '2021-01-08T13:10:30.000Z',
    },
    {
      id: 6,
      name: '销售',
      intro: '负责销售业务工作',
      menuList: [6, 7, 8, 9, 10, 11, 12], // 商品中心、随便聊聊、数据统计
      createAt: '2021-01-07T12:50:00.000Z',
      updateAt: '2021-01-09T15:30:45.000Z',
    },
    {
      id: 7,
      name: '客服',
      intro: '负责客户服务工作',
      menuList: [6, 7, 8, 9, 10], // 商品中心、随便聊聊
      createAt: '2021-01-08T13:00:10.000Z',
      updateAt: '2021-01-10T09:15:20.000Z',
    },
    {
      id: 8,
      name: '市场',
      intro: '负责市场推广工作',
      menuList: [6, 7, 8, 9, 10, 11, 12], // 商品中心、随便聊聊、数据统计
      createAt: '2021-01-09T14:10:20.000Z',
      updateAt: '2021-01-11T10:25:35.000Z',
    },
    {
      id: 9,
      name: '产品',
      intro: '负责产品设计工作',
      menuList: [6, 7, 8, 11, 12], // 商品中心、数据统计
      createAt: '2021-01-10T15:20:30.000Z',
      updateAt: '2021-01-12T11:40:50.000Z',
    },
    {
      id: 10,
      name: '测试',
      intro: '负责测试工作',
      menuList: [6, 7, 8, 11, 12], // 商品中心、数据统计
      createAt: '2021-01-11T16:30:40.000Z',
      updateAt: '2021-01-13T12:50:00.000Z',
    },
    {
      id: 11,
      name: '运维',
      intro: '负责系统运维工作',
      menuList: [1, 2, 3, 4, 5, 11, 12, 13, 14, 15], // 系统管理、数据统计、权限管理
      createAt: '2021-01-12T17:40:50.000Z',
      updateAt: '2021-01-14T13:00:10.000Z',
    },
    {
      id: 12,
      name: '数据分析',
      intro: '负责数据分析工作',
      menuList: [38, 39, 11, 12], // 系统总览、数据统计
      createAt: '2021-01-13T18:50:00.000Z',
      updateAt: '2021-01-15T14:10:20.000Z',
    },
    {
      id: 13,
      name: '内容运营',
      intro: '负责内容运营工作',
      menuList: [6, 7, 8, 9, 10], // 商品中心、随便聊聊
      createAt: '2021-01-14T19:00:10.000Z',
      updateAt: '2021-01-16T15:20:30.000Z',
    },
    {
      id: 14,
      name: 'UI设计',
      intro: '负责UI设计工作',
      menuList: [6, 7, 8], // 商品中心
      createAt: '2021-01-15T20:10:20.000Z',
      updateAt: '2021-01-17T16:30:40.000Z',
    },
    {
      id: 15,
      name: '项目经理',
      intro: '负责项目管理工作',
      menuList: [38, 39, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12], // 系统总览、系统管理、商品中心、数据统计
      createAt: '2021-01-16T21:20:30.000Z',
      updateAt: '2021-01-18T17:40:50.000Z',
    },
  ]
}

function createGoodsPageList() {
  return [
    {
      id: 7,
      name: '秋装女2018新款早秋女装裙子韩版针织连衣裙+衬衫上衣时尚套装',
      oldPrice: '127',
      newPrice: '89',
      desc: '秋装女2018新款早秋女装裙子韩版针织连衣裙+衬衫上衣时尚套装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/7/200/300',
      inventoryCount: 4044,
      saleCount: 32070,
      favorCount: 179,
      address: '上海',
      categoryId: 7,
      createAt: '2021-04-30T13:40:30.000Z',
      updateAt: '2021-04-30T13:40:30.000Z',
    },
    {
      id: 8,
      name: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      oldPrice: '99',
      newPrice: '69',
      desc: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/8/200/300',
      inventoryCount: 5234,
      saleCount: 28560,
      favorCount: 256,
      address: '北京',
      categoryId: 5,
      createAt: '2021-05-10T10:20:15.000Z',
      updateAt: '2021-05-12T14:30:20.000Z',
    },
    {
      id: 9,
      name: '夏季新款女装韩版修身显瘦短袖T恤女',
      oldPrice: '88',
      newPrice: '58',
      desc: '夏季新款女装韩版修身显瘦短袖T恤女',
      status: 0,
      imgUrl: 'https://picsum.photos/id/9/200/300',
      inventoryCount: 3120,
      saleCount: 18950,
      favorCount: 145,
      address: '广州',
      categoryId: 5,
      createAt: '2021-06-01T09:15:30.000Z',
      updateAt: '2021-06-03T11:25:45.000Z',
    },
    {
      id: 10,
      name: '2021秋冬新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      oldPrice: '128',
      newPrice: '88',
      desc: '2021秋冬新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/10/200/300',
      inventoryCount: 6789,
      saleCount: 45230,
      favorCount: 389,
      address: '深圳',
      categoryId: 5,
      createAt: '2021-09-15T13:40:20.000Z',
      updateAt: '2021-09-18T15:50:30.000Z',
    },
    {
      id: 11,
      name: '春季新款女装韩版修身显瘦长袖T恤女',
      oldPrice: '108',
      newPrice: '78',
      desc: '春季新款女装韩版修身显瘦长袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/11/200/300',
      inventoryCount: 4567,
      saleCount: 32100,
      favorCount: 267,
      address: '杭州',
      categoryId: 5,
      createAt: '2021-03-20T08:25:10.000Z',
      updateAt: '2021-03-22T10:35:25.000Z',
    },
    {
      id: 12,
      name: '夏季新款女装韩版宽松显瘦百搭休闲短袖T恤女',
      oldPrice: '95',
      newPrice: '65',
      desc: '夏季新款女装韩版宽松显瘦百搭休闲短袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/12/200/300',
      inventoryCount: 3890,
      saleCount: 25680,
      favorCount: 198,
      address: '成都',
      categoryId: 5,
      createAt: '2021-06-10T11:30:40.000Z',
      updateAt: '2021-06-12T13:40:55.000Z',
    },
    {
      id: 13,
      name: '秋冬新款女装韩版修身显瘦长袖T恤女',
      oldPrice: '118',
      newPrice: '85',
      desc: '秋冬新款女装韩版修身显瘦长袖T恤女',
      status: 0,
      imgUrl: 'https://picsum.photos/id/13/200/300',
      inventoryCount: 2345,
      saleCount: 18760,
      favorCount: 156,
      address: '武汉',
      categoryId: 5,
      createAt: '2021-09-20T14:45:30.000Z',
      updateAt: '2021-09-22T16:55:45.000Z',
    },
    {
      id: 14,
      name: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      oldPrice: '105',
      newPrice: '75',
      desc: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/14/200/300',
      inventoryCount: 5678,
      saleCount: 38920,
      favorCount: 312,
      address: '南京',
      categoryId: 5,
      createAt: '2021-03-25T09:20:15.000Z',
      updateAt: '2021-03-27T11:30:30.000Z',
    },
    {
      id: 15,
      name: '夏季新款女装韩版修身显瘦短袖T恤女',
      oldPrice: '92',
      newPrice: '62',
      desc: '夏季新款女装韩版修身显瘦短袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/15/200/300',
      inventoryCount: 4123,
      saleCount: 29850,
      favorCount: 234,
      address: '苏州',
      categoryId: 5,
      createAt: '2021-06-15T10:35:25.000Z',
      updateAt: '2021-06-17T12:45:40.000Z',
    },
    {
      id: 16,
      name: '秋冬新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      oldPrice: '135',
      newPrice: '95',
      desc: '秋冬新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/16/200/300',
      inventoryCount: 7234,
      saleCount: 51230,
      favorCount: 445,
      address: '天津',
      categoryId: 5,
      createAt: '2021-09-25T15:50:40.000Z',
      updateAt: '2021-09-27T17:00:55.000Z',
    },
    {
      id: 17,
      name: '2021春季新款女装韩版修身显瘦长袖T恤女',
      oldPrice: '112',
      newPrice: '82',
      desc: '2021春季新款女装韩版修身显瘦长袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/17/200/300',
      inventoryCount: 4890,
      saleCount: 34560,
      favorCount: 289,
      address: '重庆',
      categoryId: 5,
      createAt: '2021-03-30T10:40:50.000Z',
      updateAt: '2021-04-01T12:50:05.000Z',
    },
    {
      id: 18,
      name: '夏季新款女装韩版宽松显瘦百搭休闲短袖T恤女',
      oldPrice: '98',
      newPrice: '68',
      desc: '夏季新款女装韩版宽松显瘦百搭休闲短袖T恤女',
      status: 0,
      imgUrl: 'https://picsum.photos/id/18/200/300',
      inventoryCount: 3456,
      saleCount: 22340,
      favorCount: 178,
      address: '西安',
      categoryId: 5,
      createAt: '2021-06-20T11:45:35.000Z',
      updateAt: '2021-06-22T13:55:50.000Z',
    },
    {
      id: 19,
      name: '秋冬新款女装韩版修身显瘦长袖T恤女',
      oldPrice: '125',
      newPrice: '90',
      desc: '秋冬新款女装韩版修身显瘦长袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/19/200/300',
      inventoryCount: 6123,
      saleCount: 42350,
      favorCount: 356,
      address: '长沙',
      categoryId: 5,
      createAt: '2021-09-30T16:00:50.000Z',
      updateAt: '2021-10-02T18:10:05.000Z',
    },
    {
      id: 20,
      name: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      oldPrice: '115',
      newPrice: '80',
      desc: '2021春季新款女装韩版宽松显瘦百搭休闲长袖T恤上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/20/200/300',
      inventoryCount: 5345,
      saleCount: 36780,
      favorCount: 301,
      address: '郑州',
      categoryId: 5,
      createAt: '2021-04-05T11:50:20.000Z',
      updateAt: '2021-04-07T14:00:35.000Z',
    },
    {
      id: 21,
      name: '夏季新款女装韩版修身显瘦短袖T恤女',
      oldPrice: '89',
      newPrice: '59',
      desc: '夏季新款女装韩版修身显瘦短袖T恤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/21/200/300',
      inventoryCount: 4567,
      saleCount: 31240,
      favorCount: 245,
      address: '济南',
      categoryId: 5,
      createAt: '2021-06-25T12:55:45.000Z',
      updateAt: '2021-06-27T15:05:00.000Z',
    },
    // 增加更多商品数据，覆盖更多分类和城市
    {
      id: 22,
      name: '2021新款男士休闲T恤短袖纯棉上衣',
      oldPrice: '158',
      newPrice: '98',
      desc: '2021新款男士休闲T恤短袖纯棉上衣',
      status: 1,
      imgUrl: 'https://picsum.photos/id/22/200/300',
      inventoryCount: 5234,
      saleCount: 45680,
      favorCount: 389,
      address: '上海',
      categoryId: 1,
      createAt: '2021-07-01T10:20:15.000Z',
      updateAt: '2021-07-03T14:30:20.000Z',
    },
    {
      id: 23,
      name: '春季男士长袖衬衫商务正装',
      oldPrice: '268',
      newPrice: '188',
      desc: '春季男士长袖衬衫商务正装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/23/200/300',
      inventoryCount: 3456,
      saleCount: 28950,
      favorCount: 267,
      address: '北京',
      categoryId: 1,
      createAt: '2021-03-15T09:10:20.000Z',
      updateAt: '2021-03-17T11:20:30.000Z',
    },
    {
      id: 24,
      name: '夏季短袖POLO衫男装',
      oldPrice: '198',
      newPrice: '138',
      desc: '夏季短袖POLO衫男装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/24/200/300',
      inventoryCount: 4123,
      saleCount: 35670,
      favorCount: 312,
      address: '广州',
      categoryId: 1,
      createAt: '2021-06-10T08:25:15.000Z',
      updateAt: '2021-06-12T10:35:25.000Z',
    },
    {
      id: 25,
      name: '秋冬加厚保暖卫衣男',
      oldPrice: '298',
      newPrice: '198',
      desc: '秋冬加厚保暖卫衣男',
      status: 1,
      imgUrl: 'https://picsum.photos/id/25/200/300',
      inventoryCount: 5678,
      saleCount: 42350,
      favorCount: 378,
      address: '深圳',
      categoryId: 1,
      createAt: '2021-09-20T11:30:40.000Z',
      updateAt: '2021-09-22T13:40:50.000Z',
    },
    {
      id: 26,
      name: '休闲运动裤男宽松直筒',
      oldPrice: '168',
      newPrice: '118',
      desc: '休闲运动裤男宽松直筒',
      status: 1,
      imgUrl: 'https://picsum.photos/id/26/200/300',
      inventoryCount: 4890,
      saleCount: 36780,
      favorCount: 298,
      address: '杭州',
      categoryId: 2,
      createAt: '2021-05-15T10:15:30.000Z',
      updateAt: '2021-05-17T12:25:40.000Z',
    },
    {
      id: 27,
      name: '商务正装西裤男',
      oldPrice: '328',
      newPrice: '228',
      desc: '商务正装西裤男',
      status: 1,
      imgUrl: 'https://picsum.photos/id/27/200/300',
      inventoryCount: 2345,
      saleCount: 18950,
      favorCount: 156,
      address: '成都',
      categoryId: 2,
      createAt: '2021-04-10T09:20:15.000Z',
      updateAt: '2021-04-12T11:30:25.000Z',
    },
    {
      id: 28,
      name: '牛仔裤男修身小脚',
      oldPrice: '258',
      newPrice: '178',
      desc: '牛仔裤男修身小脚',
      status: 1,
      imgUrl: 'https://picsum.photos/id/28/200/300',
      inventoryCount: 6123,
      saleCount: 48920,
      favorCount: 412,
      address: '武汉',
      categoryId: 2,
      createAt: '2021-08-05T14:30:20.000Z',
      updateAt: '2021-08-07T16:40:30.000Z',
    },
    {
      id: 29,
      name: '运动休闲裤女',
      oldPrice: '138',
      newPrice: '88',
      desc: '运动休闲裤女',
      status: 1,
      imgUrl: 'https://picsum.photos/id/29/200/300',
      inventoryCount: 4567,
      saleCount: 34560,
      favorCount: 289,
      address: '南京',
      categoryId: 2,
      createAt: '2021-07-20T11:45:30.000Z',
      updateAt: '2021-07-22T13:55:40.000Z',
    },
    {
      id: 30,
      name: '男士休闲皮鞋商务正装',
      oldPrice: '458',
      newPrice: '328',
      desc: '男士休闲皮鞋商务正装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/30/200/300',
      inventoryCount: 3456,
      saleCount: 25680,
      favorCount: 234,
      address: '苏州',
      categoryId: 3,
      createAt: '2021-05-25T10:20:15.000Z',
      updateAt: '2021-05-27T12:30:25.000Z',
    },
    {
      id: 31,
      name: '运动鞋男跑步鞋',
      oldPrice: '398',
      newPrice: '268',
      desc: '运动鞋男跑步鞋',
      status: 1,
      imgUrl: 'https://picsum.photos/id/31/200/300',
      inventoryCount: 5234,
      saleCount: 45670,
      favorCount: 389,
      address: '天津',
      categoryId: 3,
      createAt: '2021-06-15T09:30:20.000Z',
      updateAt: '2021-06-17T11:40:30.000Z',
    },
    {
      id: 32,
      name: '女式高跟鞋单鞋',
      oldPrice: '298',
      newPrice: '198',
      desc: '女式高跟鞋单鞋',
      status: 1,
      imgUrl: 'https://picsum.photos/id/32/200/300',
      inventoryCount: 4123,
      saleCount: 34560,
      favorCount: 298,
      address: '重庆',
      categoryId: 3,
      createAt: '2021-07-10T14:15:25.000Z',
      updateAt: '2021-07-12T16:25:35.000Z',
    },
    {
      id: 33,
      name: '帆布鞋男女同款',
      oldPrice: '158',
      newPrice: '98',
      desc: '帆布鞋男女同款',
      status: 1,
      imgUrl: 'https://picsum.photos/id/33/200/300',
      inventoryCount: 6789,
      saleCount: 52340,
      favorCount: 445,
      address: '西安',
      categoryId: 3,
      createAt: '2021-08-20T10:25:30.000Z',
      updateAt: '2021-08-22T12:35:40.000Z',
    },
    {
      id: 34,
      name: '不锈钢炒锅不粘锅',
      oldPrice: '268',
      newPrice: '188',
      desc: '不锈钢炒锅不粘锅',
      status: 1,
      imgUrl: 'https://picsum.photos/id/34/200/300',
      inventoryCount: 3456,
      saleCount: 28950,
      favorCount: 267,
      address: '长沙',
      categoryId: 4,
      createAt: '2021-05-10T11:30:20.000Z',
      updateAt: '2021-05-12T13:40:30.000Z',
    },
    {
      id: 35,
      name: '厨房刀具套装',
      oldPrice: '398',
      newPrice: '268',
      desc: '厨房刀具套装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/35/200/300',
      inventoryCount: 2345,
      saleCount: 19850,
      favorCount: 178,
      address: '郑州',
      categoryId: 4,
      createAt: '2021-06-20T09:15:25.000Z',
      updateAt: '2021-06-22T11:25:35.000Z',
    },
    {
      id: 36,
      name: '实木餐桌椅组合',
      oldPrice: '2580',
      newPrice: '1880',
      desc: '实木餐桌椅组合',
      status: 1,
      imgUrl: 'https://picsum.photos/id/36/200/300',
      inventoryCount: 456,
      saleCount: 3450,
      favorCount: 289,
      address: '济南',
      categoryId: 5,
      createAt: '2021-07-15T10:20:30.000Z',
      updateAt: '2021-07-17T12:30:40.000Z',
    },
    {
      id: 37,
      name: '北欧风格沙发',
      oldPrice: '3580',
      newPrice: '2580',
      desc: '北欧风格沙发',
      status: 1,
      imgUrl: 'https://picsum.photos/id/37/200/300',
      inventoryCount: 567,
      saleCount: 4230,
      favorCount: 356,
      address: '青岛',
      categoryId: 5,
      createAt: '2021-08-10T14:30:20.000Z',
      updateAt: '2021-08-12T16:40:30.000Z',
    },
    {
      id: 38,
      name: '全棉四件套床上用品',
      oldPrice: '398',
      newPrice: '268',
      desc: '全棉四件套床上用品',
      status: 1,
      imgUrl: 'https://picsum.photos/id/38/200/300',
      inventoryCount: 3456,
      saleCount: 28950,
      favorCount: 267,
      address: '大连',
      categoryId: 6,
      createAt: '2021-05-25T11:15:25.000Z',
      updateAt: '2021-05-27T13:25:35.000Z',
    },
    {
      id: 39,
      name: '记忆棉枕头',
      oldPrice: '198',
      newPrice: '138',
      desc: '记忆棉枕头',
      status: 1,
      imgUrl: 'https://picsum.photos/id/39/200/300',
      inventoryCount: 5234,
      saleCount: 45670,
      favorCount: 389,
      address: '厦门',
      categoryId: 6,
      createAt: '2021-06-30T10:20:30.000Z',
      updateAt: '2021-07-02T12:30:40.000Z',
    },
    {
      id: 40,
      name: 'iPhone 15 Pro Max',
      oldPrice: '9999',
      newPrice: '8999',
      desc: 'iPhone 15 Pro Max',
      status: 1,
      imgUrl: 'https://picsum.photos/id/40/200/300',
      inventoryCount: 1234,
      saleCount: 9870,
      favorCount: 856,
      address: '上海',
      categoryId: 7,
      createAt: '2021-09-10T14:30:20.000Z',
      updateAt: '2021-09-12T16:40:30.000Z',
    },
    {
      id: 41,
      name: '华为Mate 60 Pro',
      oldPrice: '6999',
      newPrice: '5999',
      desc: '华为Mate 60 Pro',
      status: 1,
      imgUrl: 'https://picsum.photos/id/41/200/300',
      inventoryCount: 2345,
      saleCount: 18950,
      favorCount: 1678,
      address: '北京',
      categoryId: 7,
      createAt: '2021-08-25T11:20:15.000Z',
      updateAt: '2021-08-27T13:30:25.000Z',
    },
    {
      id: 42,
      name: 'iPad Pro 12.9英寸',
      oldPrice: '8999',
      newPrice: '7999',
      desc: 'iPad Pro 12.9英寸',
      status: 1,
      imgUrl: 'https://picsum.photos/id/42/200/300',
      inventoryCount: 890,
      saleCount: 7230,
      favorCount: 645,
      address: '广州',
      categoryId: 7,
      createAt: '2021-07-20T10:15:30.000Z',
      updateAt: '2021-07-22T12:25:40.000Z',
    },
    {
      id: 43,
      name: '55寸4K智能电视',
      oldPrice: '3999',
      newPrice: '2999',
      desc: '55寸4K智能电视',
      status: 1,
      imgUrl: 'https://picsum.photos/id/43/200/300',
      inventoryCount: 567,
      saleCount: 4520,
      favorCount: 389,
      address: '深圳',
      categoryId: 8,
      createAt: '2021-06-15T14:30:20.000Z',
      updateAt: '2021-06-17T16:40:30.000Z',
    },
    {
      id: 44,
      name: '双开门冰箱',
      oldPrice: '5999',
      newPrice: '4999',
      desc: '双开门冰箱',
      status: 1,
      imgUrl: 'https://picsum.photos/id/44/200/300',
      inventoryCount: 456,
      saleCount: 3450,
      favorCount: 298,
      address: '杭州',
      categoryId: 8,
      createAt: '2021-08-10T11:25:15.000Z',
      updateAt: '2021-08-12T13:35:25.000Z',
    },
    {
      id: 45,
      name: '全自动洗衣机',
      oldPrice: '2999',
      newPrice: '2299',
      desc: '全自动洗衣机',
      status: 1,
      imgUrl: 'https://picsum.photos/id/45/200/300',
      inventoryCount: 678,
      saleCount: 5230,
      favorCount: 445,
      address: '成都',
      categoryId: 8,
      createAt: '2021-07-25T10:20:30.000Z',
      updateAt: '2021-07-27T12:30:40.000Z',
    },
    {
      id: 46,
      name: '进口零食大礼包',
      oldPrice: '198',
      newPrice: '138',
      desc: '进口零食大礼包',
      status: 1,
      imgUrl: 'https://picsum.photos/id/46/200/300',
      inventoryCount: 5234,
      saleCount: 45670,
      favorCount: 389,
      address: '武汉',
      categoryId: 9,
      createAt: '2021-05-20T09:15:25.000Z',
      updateAt: '2021-05-22T11:25:35.000Z',
    },
    {
      id: 47,
      name: '有机茶叶礼盒装',
      oldPrice: '398',
      newPrice: '268',
      desc: '有机茶叶礼盒装',
      status: 1,
      imgUrl: 'https://picsum.photos/id/47/200/300',
      inventoryCount: 3456,
      saleCount: 28950,
      favorCount: 267,
      address: '南京',
      categoryId: 9,
      createAt: '2021-06-25T14:30:20.000Z',
      updateAt: '2021-06-27T16:40:30.000Z',
    },
    {
      id: 48,
      name: '咖啡豆精品礼盒',
      oldPrice: '298',
      newPrice: '198',
      desc: '咖啡豆精品礼盒',
      status: 1,
      imgUrl: 'https://picsum.photos/id/48/200/300',
      inventoryCount: 4123,
      saleCount: 34560,
      favorCount: 298,
      address: '苏州',
      categoryId: 9,
      createAt: '2021-07-30T11:20:15.000Z',
      updateAt: '2021-08-01T13:30:25.000Z',
    },
    {
      id: 49,
      name: 'JavaScript高级程序设计',
      oldPrice: '128',
      newPrice: '88',
      desc: 'JavaScript高级程序设计',
      status: 1,
      imgUrl: 'https://picsum.photos/id/49/200/300',
      inventoryCount: 2345,
      saleCount: 18950,
      favorCount: 1678,
      address: '天津',
      categoryId: 10,
      createAt: '2021-05-15T10:25:30.000Z',
      updateAt: '2021-05-17T12:35:40.000Z',
    },
    {
      id: 50,
      name: 'Vue.js设计与实现',
      oldPrice: '98',
      newPrice: '68',
      desc: 'Vue.js设计与实现',
      status: 1,
      imgUrl: 'https://picsum.photos/id/50/200/300',
      inventoryCount: 3456,
      saleCount: 28950,
      favorCount: 2567,
      address: '重庆',
      categoryId: 10,
      createAt: '2021-06-20T14:15:25.000Z',
      updateAt: '2021-06-22T16:25:35.000Z',
    },
    {
      id: 51,
      name: 'TypeScript编程指南',
      oldPrice: '108',
      newPrice: '78',
      desc: 'TypeScript编程指南',
      status: 1,
      imgUrl: 'https://picsum.photos/id/51/200/300',
      inventoryCount: 4123,
      saleCount: 34560,
      favorCount: 3123,
      address: '西安',
      categoryId: 10,
      createAt: '2021-07-25T09:30:20.000Z',
      updateAt: '2021-07-27T11:40:30.000Z',
    },
  ]
}

function createMenuPageList() {
  return [
    {
      id: 38,
      name: '系统总览',
      type: 1,
      url: '/main/analysis',
      icon: 'el-icon-monitor',
      sort: 1,
      createAt: '2021-04-19T14:11:02.000Z',
      updateAt: '2021-04-30T13:54:49.000Z',
      children: [
        {
          id: 39,
          url: '/main/analysis/overview',
          name: '核心技术',
          sort: 106,
          type: 2,
          children: null,
          parentId: 38,
          createAt: '2021-01-02T18:09:11.000Z',
          updateAt: '2021-04-27T23:40:03.000Z',
        },
      ],
    },
    {
      id: 1,
      name: '系统管理',
      type: 1,
      url: '/main/system',
      icon: 'el-icon-setting',
      sort: 2,
      createAt: '2021-01-01T10:00:00.000Z',
      updateAt: '2021-01-01T10:00:00.000Z',
      children: [
        {
          id: 2,
          url: '/main/system/user',
          name: '用户管理',
          sort: 100,
          type: 2,
          children: null,
          parentId: 1,
          createAt: '2021-01-02T10:01:52.000Z',
          updateAt: '2021-01-02T10:01:52.000Z',
        },
        {
          id: 3,
          url: '/main/system/role',
          name: '角色管理',
          sort: 101,
          type: 2,
          children: null,
          parentId: 1,
          createAt: '2021-01-03T10:01:52.000Z',
          updateAt: '2021-01-03T10:01:52.000Z',
        },
        {
          id: 4,
          url: '/main/system/menu',
          name: '菜单管理',
          sort: 102,
          type: 2,
          children: null,
          parentId: 1,
          createAt: '2021-01-04T10:01:52.000Z',
          updateAt: '2021-01-04T10:01:52.000Z',
        },
        {
          id: 5,
          url: '/main/system/department',
          name: '部门管理',
          sort: 103,
          type: 2,
          children: null,
          parentId: 1,
          createAt: '2021-01-05T10:01:52.000Z',
          updateAt: '2021-01-05T10:01:52.000Z',
        },
      ],
    },
    {
      id: 6,
      name: '商品中心',
      type: 1,
      url: '/main/product',
      icon: 'el-icon-goods',
      sort: 3,
      createAt: '2021-01-06T10:00:00.000Z',
      updateAt: '2021-01-06T10:00:00.000Z',
      children: [
        {
          id: 7,
          url: '/main/product/goods',
          name: '商品信息',
          sort: 104,
          type: 2,
          children: null,
          parentId: 6,
          createAt: '2021-01-07T10:01:52.000Z',
          updateAt: '2021-01-07T10:01:52.000Z',
        },
        {
          id: 8,
          url: '/main/product/category',
          name: '商品类别',
          sort: 105,
          type: 2,
          children: null,
          parentId: 6,
          createAt: '2021-01-08T10:01:52.000Z',
          updateAt: '2021-01-08T10:01:52.000Z',
        },
      ],
    },
    {
      id: 9,
      name: '随便聊聊',
      type: 1,
      url: '/main/story',
      icon: 'el-icon-chat-line-round',
      sort: 4,
      createAt: '2021-01-09T10:00:00.000Z',
      updateAt: '2021-01-09T10:00:00.000Z',
      children: [
        {
          id: 10,
          url: '/main/story/chat',
          name: '你的故事',
          sort: 108,
          type: 2,
          children: null,
          parentId: 9,
          createAt: '2021-01-10T10:01:52.000Z',
          updateAt: '2021-01-10T10:01:52.000Z',
        },
      ],
    },
    {
      id: 11,
      name: '系统总览',
      type: 1,
      url: '/main/analysis',
      icon: 'el-icon-data-line',
      sort: 5,
      createAt: '2021-01-11T10:00:00.000Z',
      updateAt: '2021-01-11T10:00:00.000Z',
      children: [
        {
          id: 12,
          url: '/main/analysis/dashboard',
          name: '数据统计',
          sort: 109,
          type: 2,
          children: null,
          parentId: 11,
          createAt: '2021-01-12T10:01:52.000Z',
          updateAt: '2021-01-12T10:01:52.000Z',
        },
      ],
    },
    {
      id: 13,
      name: '权限管理',
      type: 1,
      url: '/main/permission',
      icon: 'el-icon-lock',
      sort: 6,
      createAt: '2021-01-13T10:00:00.000Z',
      updateAt: '2021-01-13T10:00:00.000Z',
      children: [
        {
          id: 14,
          url: '/main/permission/role',
          name: '角色权限',
          sort: 110,
          type: 2,
          children: null,
          parentId: 13,
          createAt: '2021-01-14T10:01:52.000Z',
          updateAt: '2021-01-14T10:01:52.000Z',
        },
        {
          id: 15,
          url: '/main/permission/user',
          name: '用户权限',
          sort: 111,
          type: 2,
          children: null,
          parentId: 13,
          createAt: '2021-01-15T10:01:52.000Z',
          updateAt: '2021-01-15T10:01:52.000Z',
        },
      ],
    },
  ]
}

// 保留此函数以备将来使用，目前由 /api/role/:id/menu 接口根据角色的 menuList 动态生成菜单
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function createUserMenus() {
  return [
    {
      id: 1000,
      url: '',
      name: '模拟多级菜单',
      sort: 106,
      type: 1, // 目录
      children: [
        {
          id: 1000,
          url: '',
          name: '菜单1(目录)',
          sort: 106,
          type: 1, // 目录
          children: [
            {
              id: 1000,
              url: '',
              name: '菜单1.1(目录)',
              sort: 106,
              type: 1, // 目录
              children: [
                {
                  id: 1000,
                  url: '',
                  name: '菜单1.1.1',
                  sort: 106,
                  type: 2, // 菜单
                  children: null,
                  parentId: 38,
                },
              ],
              parentId: 38,
            },
            {
              id: 1000,
              url: '',
              name: '菜单1.2',
              sort: 106,
              type: 2, // 菜单
              children: [],
              parentId: 38,
            },
          ],
          parentId: 38,
        },
        {
          id: 1000,
          url: '',
          name: '菜单2',
          sort: 106,
          type: 2, // 菜单
          children: null,
          parentId: 38,
        },
      ],
      parentId: 38,
    },
    {
      id: 38,
      name: '系统总览m',
      type: 1,
      url: '/main/analysis',
      icon: 'el-icon-monitor',
      sort: 1,
      children: [
        {
          id: 39,
          url: '/main/analysis/overview',
          name: '核心技术m',
          sort: 106,
          type: 2,
          children: null,
          parentId: 38,
        },
        {
          id: 40,
          url: '/main/analysis/dashboard',
          name: '商品统计',
          sort: 107,
          type: 2,
          children: null,
          parentId: 38,
        },
      ],
    },
    {
      id: 1,
      name: '系统管理',
      type: 1,
      url: '/main/system',
      icon: 'el-icon-setting',
      sort: 2,
      children: [
        {
          id: 2,
          url: '/main/system/user',
          name: '用户管理',
          sort: 100,
          type: 2,
          children: [
            {
              id: 5,
              url: null,
              name: '创建用户',
              sort: null,
              type: 3,
              parentId: 2,
              permission: 'system:user:create',
            },
            {
              id: 6,
              url: null,
              name: '删除用户',
              sort: null,
              type: 3,
              parentId: 2,
              permission: 'system:user:delete',
            },
            {
              id: 7,
              url: null,
              name: '修改用户',
              sort: null,
              type: 3,
              parentId: 2,
              permission: 'system:user:update',
            },
            {
              id: 8,
              url: null,
              name: '查询用户',
              sort: null,
              type: 3,
              parentId: 2,
              permission: 'system:user:query',
            },
          ],
          parentId: 1,
        },
        {
          id: 3,
          url: '/main/system/department',
          name: '部门管理',
          sort: 101,
          type: 2,
          children: [
            {
              id: 17,
              url: null,
              name: '创建部门',
              sort: null,
              type: 3,
              parentId: 3,
              permission: 'system:department:create',
            },
            {
              id: 18,
              url: null,
              name: '删除部门',
              sort: null,
              type: 3,
              parentId: 3,
              permission: 'system:department:delete',
            },
            {
              id: 19,
              url: null,
              name: '修改部门',
              sort: null,
              type: 3,
              parentId: 3,
              permission: 'system:department:update',
            },
            {
              id: 20,
              url: null,
              name: '查询部门',
              sort: null,
              type: 3,
              parentId: 3,
              permission: 'system:department:query',
            },
          ],
          parentId: 1,
        },
        {
          id: 4,
          url: '/main/system/menu',
          name: '菜单管理',
          sort: 103,
          type: 2,
          children: [
            {
              id: 21,
              url: null,
              name: '创建菜单',
              sort: null,
              type: 3,
              parentId: 4,
              permission: 'system:menu:create',
            },
            {
              id: 22,
              url: null,
              name: '删除菜单',
              sort: null,
              type: 3,
              parentId: 4,
              permission: 'system:menu:delete',
            },
            {
              id: 23,
              url: null,
              name: '修改菜单',
              sort: null,
              type: 3,
              parentId: 4,
              permission: 'system:menu:update',
            },
            {
              id: 24,
              url: null,
              name: '查询菜单',
              sort: null,
              type: 3,
              parentId: 4,
              permission: 'system:menu:query',
            },
          ],
          parentId: 1,
        },
        {
          id: 25,
          url: '/main/system/role',
          name: '角色管理',
          sort: 102,
          type: 2,
          children: [
            {
              id: 26,
              url: null,
              name: '创建角色',
              sort: null,
              type: 3,
              parentId: 25,
              permission: 'system:role:create',
            },
            {
              id: 27,
              url: null,
              name: '删除角色',
              sort: null,
              type: 3,
              parentId: 25,
              permission: 'system:role:delete',
            },
            {
              id: 28,
              url: null,
              name: '修改角色',
              sort: null,
              type: 3,
              parentId: 25,
              permission: 'system:role:update',
            },
            {
              id: 29,
              url: null,
              name: '查询角色',
              sort: null,
              type: 3,
              parentId: 25,
              permission: 'system:role:query',
            },
          ],
          parentId: 1,
        },
      ],
    },
    {
      id: 9,
      name: '商品中心',
      type: 1,
      url: '/main/product',
      icon: 'el-icon-goods',
      sort: 3,
      children: [
        {
          id: 15,
          url: '/main/product/category',
          name: '商品类别',
          sort: 104,
          type: 2,
          children: [
            {
              id: 30,
              url: null,
              name: '创建类别',
              sort: null,
              type: 3,
              parentId: 15,
              permission: 'system:category:create',
            },
            {
              id: 31,
              url: null,
              name: '删除类别',
              sort: null,
              type: 3,
              parentId: 15,
              permission: 'system:category:delete',
            },
            {
              id: 32,
              url: null,
              name: '修改类别',
              sort: null,
              type: 3,
              parentId: 15,
              permission: 'system:category:update',
            },
            {
              id: 33,
              url: null,
              name: '查询类别',
              sort: null,
              type: 3,
              parentId: 15,
              permission: 'system:category:query',
            },
          ],
          parentId: 9,
        },
        {
          id: 16,
          url: '/main/product/goods',
          name: '商品信息',
          sort: 105,
          type: 2,
          children: [
            {
              id: 34,
              url: null,
              name: '创建商品',
              sort: null,
              type: 3,
              parentId: 16,
              permission: 'system:shops:create',
            },
            {
              id: 35,
              url: null,
              name: '删除商品',
              sort: null,
              type: 3,
              parentId: 16,
              permission: 'system:shops:delete',
            },
            {
              id: 36,
              url: null,
              name: '修改商品',
              sort: null,
              type: 3,
              parentId: 16,
              permission: 'system:shops:update',
            },
            {
              id: 37,
              url: null,
              name: '查询商品',
              sort: null,
              type: 3,
              parentId: 16,
              permission: 'system:shops:query',
            },
          ],
          parentId: 9,
        },
      ],
    },
    {
      id: 41,
      name: '随便聊聊',
      type: 1,
      url: '/main/story',
      icon: 'el-icon-chat-line-round',
      sort: 4,
      children: [
        {
          id: 42,
          url: '/main/story/chat',
          name: '你的故事',
          sort: 108,
          type: 2,
          children: null,
          parentId: 41,
        },
        {
          id: 43,
          url: '/main/story/list',
          name: '故事列表',
          sort: 109,
          type: 2,
          children: null,
          parentId: 41,
        },
      ],
    },
    {
      id: 999998,
      url: 'https://v3.cn.vuejs.org/guide/introduction.html',
      name: 'Vue3 Doc',
      icon: 'el-icon-collection-tag',
      sort: 99998,
      type: 2,
      children: [],
    },
    // {
    //     "id": 999999,
    //     "url": "/main/story/chat",
    //     "name": "你的故事-T",
    //     "icon": "el-icon-edit-outline",
    //     "sort": 99999,
    //     "type": 2,
    //     "children": [],
    // },
  ]
}
