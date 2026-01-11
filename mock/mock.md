## 数据持久化的原理

### 1. 数据存储在服务器端内存中

```typescript
// mock/user.ts (第 4-8 行)
let userListData: any[] = [] // ← 这个变量在 Node.js 服务器内存中
let roleListData: any[] = []
let goodsListData: any[] = []
// ...
```

这些变量位于 Node.js 进程的内存中，不在浏览器。

### 2. 初始化逻辑的条件判断

```typescript
// mock/user.ts (第 11-27 行)
function initDataStore() {
  if (userListData.length === 0) {
    // ← 关键：只有为空时才初始化
    userListData = createUserPageList()
  }
  // ...
}
```

- 首次启动：`userListData.length === 0` 为 true，会调用 `createUserPageList()` 初始化
- 已有数据：如果数组不为空，不会重新初始化

### 3. 数据修改操作

```typescript
// 创建用户时 (第 277 行)
userListData.push(newUser) // ← 直接修改服务器内存中的数组

// 删除用户时 (第 259 行)
userListData.splice(index, 1) // ← 直接修改服务器内存中的数组

// 编辑用户时 (第 277 行)
userListData[index] = updatedUser // ← 直接修改服务器内存中的数组
```

这些操作直接修改服务器内存中的数据。

### 4. 浏览器缓存 vs 服务器内存

```
┌─────────────────┐         ┌──────────────────┐
│   浏览器端       │         │   Node.js 服务器  │
│                 │         │                  │
│  - LocalStorage │         │  - userListData  │ ← 数据在这里！
│  - SessionStorage│         │  - roleListData  │
│  - Cookie       │         │  - goodsListData │
│  - Cache        │         │  - ...           │
└─────────────────┘         └──────────────────┘
      ↑                              ↑
   清空这里                   不影响这里！
```

- 清空浏览器缓存：只影响浏览器端存储（LocalStorage、SessionStorage、Cookie 等）
- 服务器内存：不受影响，数据仍在 `userListData` 中

### 5. 数据生命周期

```
1. 启动开发服务器 (npm run dev)
   ↓
2. 加载 mock/user.ts 模块
   ↓
3. 执行 initDataStore() → userListData = [初始数据]
   ↓
4. 用户创建新用户 → userListData.push(newUser)
   ↓
5. 清空浏览器缓存 → 不影响服务器内存
   ↓
6. 重新登录 → 请求 /api/user/list
   ↓
7. 返回 userListData (包含新创建的用户)
   ↓
8. 只要服务器不重启，数据一直保留
```

## 如何重置数据

如果需要重置为初始数据，有以下方式：

### 方法 1：重启开发服务器（推荐）

```bash
# 停止服务器 (Ctrl+C)
# 然后重新启动
npm run dev
```

### 方法 2：修改初始化逻辑（开发时）

可以添加一个重置接口：

```typescript
// 在 mock/user.ts 中添加重置接口
{
  url: '/api/reset',
  method: 'post',
  response: () => {
    userListData = createUserPageList()
    roleListData = createRolePageList()
    // ... 重置其他数据
    return resultSuccess({ message: '数据已重置' })
  }
}
```

## 总结

- 数据存储在 Node.js 服务器内存中，不在浏览器
- 清空浏览器缓存不影响服务器内存
- 只要开发服务器不重启，内存中的数据会一直保留
- 这是正常行为，模拟了真实后端数据库的持久化效果

这是 mock 服务器的预期行为，模拟了真实后端的数据持久化。

解释为什么 `mock/` 目录下的代码在服务器端执行：

[3 tools called]

解释为什么 `mock/` 目录下的代码在服务器端执行：

[1 tool called]

## 核心原因

### 1. **Vite 插件在 Node.js 环境中运行**

```typescript
// vite.config.ts
import { viteMockServe } from 'vite-plugin-mock' // ← 这是一个 Node.js 模块

export default defineConfig({
  plugins: [
    viteMockServe({
      mockPath: 'mock', // ← 插件在服务器启动时读取这个目录
    }),
  ],
})
```

要点：

- `vite.config.ts` 在 Node.js 中执行（不是浏览器）
- 所有 Vite 插件都在 Node.js 进程中运行
- `vite-plugin-mock` 在开发服务器启动时加载 `mock/` 目录

### 2. **执行流程**

```
npm run dev
  ↓
Node.js 启动 Vite 开发服务器
  ↓
读取 vite.config.ts（在 Node.js 中）
  ↓
加载 vite-plugin-mock 插件（在 Node.js 中）
  ↓
扫描 mock/ 目录（在 Node.js 中）
  ↓
使用 require() 加载 mock/user.ts（在 Node.js 中执行）
  ↓
创建中间件拦截 /api/* 请求
  ↓
请求到达时，在服务器端执行 response 函数
```

### 3. **关键区别**

| 特性             | `mock/` 目录   | `src/` 目录       |
| ---------------- | -------------- | ----------------- |
| **执行环境**     | Node.js 服务器 | 浏览器            |
| **何时加载**     | 服务器启动时   | 浏览器加载页面时  |
| **是否打包**     | ❌ 不打包      | ✅ 打包到 `dist/` |
| **发送到浏览器** | ❌ 不会        | ✅ 会             |

### 4. **实际验证**

你可以通过以下方式验证：

```typescript
// mock/user.ts
console.log('我在哪里执行？', typeof process !== 'undefined' ? 'Node.js' : 'Browser')
// 输出：我在哪里执行？ Node.js
// 👀 查看：终端（Terminal），不是浏览器控制台

// src/store/index.ts
console.log('我在哪里执行？', typeof window !== 'undefined' ? 'Browser' : 'Node.js')
// 输出：我在哪里执行？ Browser
// 👀 查看：浏览器开发者工具 Console
```

### 5. **为什么这样设计？**

Mock 数据需要：

- 拦截 HTTP 请求（需要在服务器端）
- 模拟后端 API（需要在服务器端）
- 持久化数据（服务器内存）
- 不发送到浏览器（节省带宽，保护代码）

## 简单记忆

- `mock/` = 服务器端代码（Node.js 执行）
- `src/` = 浏览器端代码（浏览器执行）

已创建详细文档 `mock/why-server-side.md`，包含原理和验证方法。
