# 如何判断变量存储位置

## 方法 1: 查看文件路径

### 服务器端变量（Node.js 内存）
- 位置：`mock/` 目录下的文件
- 示例：
  ```typescript
  // mock/user.ts
  let userListData: any[] = []  // ← 服务器内存
  ```

### 浏览器端变量（浏览器内存）
- 位置：`src/` 目录下的文件
- 示例：
  ```typescript
  // src/store/index.ts
  const store = createStore({...})  // ← 浏览器内存
  ```

## 方法 2: 使用 console.log 测试

### 测试服务器端变量
```typescript
// mock/user.ts
console.log('=== 服务器端执行 ===')
console.log('userListData:', userListData)
// 查看：终端（Terminal）输出，不是浏览器控制台
```

### 测试浏览器端变量
```typescript
// src/store/index.ts
console.log('=== 浏览器端执行 ===')
console.log('store:', store)
// 查看：浏览器开发者工具 Console
```

## 方法 3: 检查是否可以使用浏览器 API

### 服务器端（不能使用浏览器 API）
```typescript
// mock/user.ts
// ❌ 这些会报错
// window.localStorage  // ReferenceError
// document.getElementById // ReferenceError
// navigator.userAgent  // ReferenceError

// ✅ 可以使用 Node.js API
// fs.readFileSync
// path.join
// process.env
```

### 浏览器端（可以使用浏览器 API）
```typescript
// src/utils/cache.ts
// ✅ 这些可以正常使用
window.localStorage.setItem('key', 'value')
document.getElementById('app')
navigator.userAgent

// ❌ 不能使用 Node.js API
// fs.readFileSync  // ReferenceError
// process.env      // undefined
```

## 方法 4: 检查变量持久化行为

### 服务器端变量
- ✅ 清空浏览器缓存 → 数据仍然存在
- ✅ 刷新页面 → 数据仍然存在
- ❌ 重启开发服务器 → 数据重置

### 浏览器端变量
- ❌ 清空浏览器缓存 → 数据丢失（如果存储在 localStorage）
- ✅ 刷新页面 → Vuex 状态重置（除非持久化）
- ✅ 重启开发服务器 → 不影响浏览器数据

## 方法 5: 查看构建产物

### 服务器端代码
- 不会被打包到 `dist/` 目录
- 只在开发服务器运行时存在

### 浏览器端代码
- 会被打包到 `dist/` 目录
- 可以在浏览器中查看源码

## 实际示例对比

### 示例 1: 服务器端变量
```typescript
// mock/user.ts
let userListData: any[] = []  // ← 服务器内存

// 测试：在接口中修改
{
  url: '/api/user',
  method: 'post',
  response: ({ body }) => {
    userListData.push(body)  // 修改服务器内存
    console.log('服务器端 userListData:', userListData)
    // 查看终端输出
  }
}
```

### 示例 2: 浏览器端变量
```typescript
// src/store/index.ts
const store = createStore({
  state: {
    entireDepartment: []  // ← 浏览器内存
  }
})

// 测试：在组件中修改
// src/views/main/system/user/user.vue
const store = useStore()
store.state.entireDepartment.push(item)  // 修改浏览器内存
console.log('浏览器端 store:', store)
// 查看浏览器控制台
```

## 快速判断清单

- [ ] 文件在 `mock/` 目录？ → 服务器端
- [ ] 文件在 `src/` 目录？ → 浏览器端
- [ ] 可以使用 `window` 对象？ → 浏览器端
- [ ] 可以使用 `process` 对象？ → 服务器端
- [ ] console.log 在终端显示？ → 服务器端
- [ ] console.log 在浏览器控制台显示？ → 浏览器端
- [ ] 清空浏览器缓存后数据还在？ → 服务器端
- [ ] 清空浏览器缓存后数据丢失？ → 浏览器端（localStorage）
