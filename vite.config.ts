import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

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
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
