import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { viteMockServe } from 'vite-plugin-mock'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [
        ElementPlusResolver({
          // 按需导入样式
          importStyle: 'sass', // 或者 'css'，推荐 'sass' 可以自定义主题
        }),
      ],
    }),
    Components({
      resolvers: [
        ElementPlusResolver({
          // 按需导入样式
          importStyle: 'sass', // 或者 'css'，推荐 'sass' 可以自定义主题
        }),
      ],
    }),
    // 仅在开发环境启用 mock
    viteMockServe({
      mockPath: 'mock',
      enable: true, // 开发环境默认启用
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1', // 强制使用 IPv4，避免 Cursor 中 IPv6 权限问题
    port: 5173,
  },
})
