# 为什么 mock/ 目录下的代码在服务器端执行？

## 核心原因：vite-plugin-mock 的工作原理

### 1. Vite 插件运行环境

```typescript
// vite.config.ts
import { viteMockServe } from 'vite-plugin-mock'

export default defineConfig({
  plugins: [
    viteMockServe({
      mockPath: 'mock',  // ← 指定 mock 文件目录
      enable: true,
    }),
  ],
})
```

**关键点：**
- `vite.config.ts` 在 **Node.js 环境**中执行
- Vite 插件在 **开发服务器启动时**加载
- 插件代码在 **Node.js 进程**中运行，不在浏览器中

### 2. vite-plugin-mock 的执行流程

```
┌─────────────────────────────────────────────────────────┐
│  1. 启动开发服务器 (npm run dev)                        │
│     ↓                                                    │
│  2. Node.js 读取 vite.config.ts                         │
│     ↓                                                    │
│  3. vite-plugin-mock 插件被加载                         │
│     ↓                                                    │
│  4. 插件扫描 mock/ 目录下的文件                          │
│     ↓                                                    │
│  5. 使用 Node.js 的 require/import 加载 mock 文件       │
│     ↓                                                    │
│  6. mock/user.ts 在 Node.js 进程中执行                  │
│     ↓                                                    │
│  7. 创建 Express/Koa 中间件拦截 /api/* 请求             │
│     ↓                                                    │
│  8. 请求到达时，在服务器端执行 response 函数             │
└─────────────────────────────────────────────────────────┘
```

### 3. 代码执行位置对比

#### ❌ 浏览器端执行（src/ 目录）

```typescript
// src/store/index.ts
// 这个文件会被：
// 1. Vite 打包工具处理
// 2. 转换为浏览器可执行的 JavaScript
// 3. 发送到浏览器
// 4. 在浏览器中执行

const store = createStore({...})  // ← 在浏览器中执行
```

**执行流程：**
```
src/store/index.ts 
  → Vite 打包 
  → dist/index.js 
  → 浏览器下载 
  → 浏览器执行
```

#### ✅ 服务器端执行（mock/ 目录）

```typescript
// mock/user.ts
// 这个文件会被：
// 1. vite-plugin-mock 插件读取
// 2. 在 Node.js 环境中直接执行
// 3. 不会被打包到 dist/
// 4. 不会发送到浏览器

let userListData: any[] = []  // ← 在 Node.js 服务器中执行
```

**执行流程：**
```
mock/user.ts 
  → vite-plugin-mock 读取 
  → Node.js 直接执行 
  → 创建中间件 
  → 拦截请求
```

### 4. 实际验证方法

#### 方法 1: 查看构建产物

```bash
# 构建项目
npm run build

# 查看 dist/ 目录
ls dist/

# 结果：
# ✅ 会看到 src/ 目录下的代码被打包
# ❌ 不会看到 mock/ 目录下的代码
```

#### 方法 2: 在代码中添加测试

```typescript
// mock/user.ts
console.log('执行环境:', typeof process !== 'undefined' ? 'Node.js' : 'Browser')
console.log('process.env:', process.env)  // ← 只能在 Node.js 中使用

// 输出：执行环境: Node.js
// 输出：process.env: { NODE_ENV: 'development', ... }
```

```typescript
// src/store/index.ts
console.log('执行环境:', typeof window !== 'undefined' ? 'Browser' : 'Node.js')
console.log('window:', window)  // ← 只能在浏览器中使用

// 输出：执行环境: Browser
// 输出：window: Window { ... }
```

#### 方法 3: 查看网络请求

```typescript
// 浏览器发送请求
fetch('/api/user/list', { method: 'POST' })

// 请求流程：
// 1. 浏览器 → 发送 HTTP 请求到 localhost:5173/api/user/list
// 2. Vite 开发服务器 → 接收请求
// 3. vite-plugin-mock 中间件 → 拦截 /api/* 请求
// 4. mock/user.ts → 在服务器端执行 response 函数
// 5. 服务器 → 返回响应给浏览器
```

### 5. vite-plugin-mock 内部实现原理（简化版）

```typescript
// vite-plugin-mock 内部大致实现（伪代码）

function viteMockServe(options) {
  return {
    name: 'vite-plugin-mock',
    configureServer(server) {
      // 1. 在服务器启动时执行
      const mockFiles = scanMockFiles(options.mockPath)  // 扫描 mock/ 目录
      
      // 2. 在 Node.js 环境中加载 mock 文件
      const mockData = mockFiles.map(file => {
        // 使用 Node.js 的 require/import 加载
        return require(file)  // ← 在服务器端执行
      })
      
      // 3. 创建中间件拦截请求
      server.middlewares.use('/api', (req, res, next) => {
        // 4. 在服务器端匹配路由
        const handler = findHandler(mockData, req.url)
        
        if (handler) {
          // 5. 在服务器端执行 response 函数
          const result = handler.response({ 
            url: req.url, 
            body: req.body 
          })
          
          // 6. 返回响应给浏览器
          res.json(result)
        } else {
          next()
        }
      })
    }
  }
}
```

### 6. 为什么不能使用浏览器 API？

```typescript
// mock/user.ts
// ❌ 这些会报错，因为代码在 Node.js 中执行

window.localStorage  // ReferenceError: window is not defined
document.getElementById  // ReferenceError: document is not defined
navigator.userAgent  // ReferenceError: navigator is not defined

// ✅ 这些可以正常使用，因为代码在 Node.js 中执行

process.env.NODE_ENV  // 'development'
require('fs')  // Node.js 文件系统模块
require('path')  // Node.js 路径模块
```

### 7. 总结

| 特性 | mock/ 目录 | src/ 目录 |
|------|-----------|-----------|
| **执行环境** | Node.js 服务器 | 浏览器 |
| **加载时机** | 服务器启动时 | 浏览器加载页面时 |
| **打包处理** | ❌ 不打包 | ✅ 打包到 dist/ |
| **发送到浏览器** | ❌ 不会 | ✅ 会 |
| **可使用 Node.js API** | ✅ 可以 | ❌ 不可以 |
| **可使用浏览器 API** | ❌ 不可以 | ✅ 可以 |
| **变量存储位置** | 服务器内存 | 浏览器内存 |
| **持久化** | 直到服务器重启 | 页面刷新后重置 |

### 8. 关键理解点

1. **Vite 插件 = Node.js 代码**
   - 所有 Vite 插件都在 Node.js 环境中运行
   - `vite.config.ts` 在 Node.js 中执行

2. **mock 文件 = 服务器端代码**
   - 被 vite-plugin-mock 在服务器端加载和执行
   - 作为中间件拦截和处理请求

3. **src 文件 = 浏览器端代码**
   - 被 Vite 打包工具处理
   - 最终在浏览器中执行

4. **请求流程**
   ```
   浏览器 → HTTP 请求 → Vite 服务器 → mock 中间件 → 服务器端执行 → 返回响应 → 浏览器
   ```
