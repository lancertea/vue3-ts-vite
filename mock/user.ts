import { resultError, resultSuccess } from './utils/_util'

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
  // user menu
  {
    url: '/api/role/:id/menu',
    timeout: 1000,
    method: 'get',
    response: () => {
      // 统一返回菜单，包装在 resultSuccess 中保持一致性
      return resultSuccess(createUserMenus())
    },
  },
  // user list (page list data)
  {
    url: '/api/user/list',
    timeout: 1000,
    method: 'post',
    response: ({ body }) => {
      const { offset = 0, size = 10, name, cellphone, realname, enable } = body || {}
      const allUsers = createUserPageList()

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
      const allRoles = createRolePageList()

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
  // todo ...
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

function createRolePageList() {
  return [
    {
      id: 1,
      name: '超级管理员',
      intro: '所有权限',
      createAt: '2021-01-02T10:01:52.000Z',
      updateAt: '2021-01-02T10:01:52.000Z',
    },
    {
      id: 2,
      name: '运营',
      intro: '负责日常运营工作',
      createAt: '2021-01-03T08:15:20.000Z',
      updateAt: '2021-01-05T14:30:10.000Z',
    },
    {
      id: 3,
      name: '人事',
      intro: '负责人事管理工作',
      createAt: '2021-01-04T09:20:30.000Z',
      updateAt: '2021-01-06T16:45:25.000Z',
    },
    {
      id: 4,
      name: '财务',
      intro: '负责财务相关工作',
      createAt: '2021-01-05T10:30:40.000Z',
      updateAt: '2021-01-07T11:20:15.000Z',
    },
    {
      id: 5,
      name: '技术',
      intro: '负责技术开发工作',
      createAt: '2021-01-06T11:40:50.000Z',
      updateAt: '2021-01-08T13:10:30.000Z',
    },
    {
      id: 6,
      name: '销售',
      intro: '负责销售业务工作',
      createAt: '2021-01-07T12:50:00.000Z',
      updateAt: '2021-01-09T15:30:45.000Z',
    },
    {
      id: 7,
      name: '客服',
      intro: '负责客户服务工作',
      createAt: '2021-01-08T13:00:10.000Z',
      updateAt: '2021-01-10T09:15:20.000Z',
    },
    {
      id: 8,
      name: '市场',
      intro: '负责市场推广工作',
      createAt: '2021-01-09T14:10:20.000Z',
      updateAt: '2021-01-11T10:25:35.000Z',
    },
    {
      id: 9,
      name: '产品',
      intro: '负责产品设计工作',
      createAt: '2021-01-10T15:20:30.000Z',
      updateAt: '2021-01-12T11:40:50.000Z',
    },
    {
      id: 10,
      name: '测试',
      intro: '负责测试工作',
      createAt: '2021-01-11T16:30:40.000Z',
      updateAt: '2021-01-13T12:50:00.000Z',
    },
    {
      id: 11,
      name: '运维',
      intro: '负责系统运维工作',
      createAt: '2021-01-12T17:40:50.000Z',
      updateAt: '2021-01-14T13:00:10.000Z',
    },
    {
      id: 12,
      name: '数据分析',
      intro: '负责数据分析工作',
      createAt: '2021-01-13T18:50:00.000Z',
      updateAt: '2021-01-15T14:10:20.000Z',
    },
    {
      id: 13,
      name: '内容运营',
      intro: '负责内容运营工作',
      createAt: '2021-01-14T19:00:10.000Z',
      updateAt: '2021-01-16T15:20:30.000Z',
    },
    {
      id: 14,
      name: 'UI设计',
      intro: '负责UI设计工作',
      createAt: '2021-01-15T20:10:20.000Z',
      updateAt: '2021-01-17T16:30:40.000Z',
    },
    {
      id: 15,
      name: '项目经理',
      intro: '负责项目管理工作',
      createAt: '2021-01-16T21:20:30.000Z',
      updateAt: '2021-01-18T17:40:50.000Z',
    },
  ]
}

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
