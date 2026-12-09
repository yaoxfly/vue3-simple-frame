import { defineConfig, loadEnv } from 'vite'
import { viteMockServe } from 'vite-plugin-mock'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { resolve } from 'node:path'
import eslintPlugin from 'vite-plugin-eslint'
import { createHtmlPlugin } from 'vite-plugin-html'
import compression from 'vite-plugin-compression'
import { visualizer } from 'rollup-plugin-visualizer' // 性能分析，打开stats.html，查看打包情况
import legacy from '@vitejs/plugin-legacy'
import AutoImport from 'unplugin-auto-import/vite'
import postcssImport from 'postcss-import'
import autoprefixer from 'autoprefixer'
import UnoCSS from 'unocss/vite'
import browserslist from 'browserslist' // 统一js/css兼容性
import checker from 'vite-plugin-checker'
import externalGlobals from 'rollup-plugin-external-globals'
import postcsspxtoviewport8plugin from 'postcss-px-to-viewport-8-plugin'
import packageJson from './package.json' with { type: 'json' }

const { dependencies, pnpm } = packageJson
const browserslistConfig = browserslist.loadConfig({ path: '.' }) // npx browserslist "> 0.04%, last 2 versions,Firefox ESR,not dead" 查询兼容的浏览器
const externalGlobalsConfig = {
  vue: 'Vue',
  axios: 'axios',
  'vue-demi': 'VueDemi', // VueUse 11 的 IIFE 依赖 VueDemi
  'vue-router': 'VueRouter',
  qs: 'Qs',
  pinia: 'Pinia',
  '@vueuse/core': 'VueUse',
  '@vueuse/shared': 'VueUse'
}

const cdn = {
  css: [],
  js: [
    {
      // vue
      url: `https://cdn.jsdelivr.net/npm/vue@${dependencies.vue}/dist/vue.global.prod.js`,
      rel: 'preload' // preload | prefetch
    },
    {
      // VueUse 前置依赖
      url: `https://cdn.jsdelivr.net/npm/vue-demi@${pnpm.overrides['vue-demi']}/lib/index.iife.js`,
      rel: 'preload'
    },
    {
      // pinia
      url: `https://cdn.jsdelivr.net/npm/pinia@${dependencies.pinia}/dist/pinia.iife.prod.js`,
      rel: 'preload'
    },
    {
      // vue-router
      url: `https://cdn.jsdelivr.net/npm/vue-router@${dependencies['vue-router']}/dist/vue-router.global.prod.js`,
      rel: 'preload'
    },
    {
      // axios
      url: `https://cdn.jsdelivr.net/npm/axios@${dependencies.axios}/dist/axios.min.js`,
      rel: 'preload'
    },
    {
      // qs
      url: `https://cdn.jsdelivr.net/npm/qs@${dependencies.qs}/dist/qs.js`,
      rel: 'preload'
    },
    {
      // shared  vueuse/core 前置插件
      url: `https://cdn.jsdelivr.net/npm/@vueuse/shared@${dependencies['@vueuse/core']}/index.iife.js`,
      rel: 'preload'
    },
    {
      // @vueuse/core
      url: `https://cdn.jsdelivr.net/npm/@vueuse/core@${dependencies['@vueuse/core']}/index.iife.js`,
      rel: 'preload'
    }
  ]
}

const postCssPxToViewportConfig = {
  unitToConvert: 'px',
  viewportWidth: 1920,
  unitPrecision: 5, // 单位转换后保留的精度
  propList: ['*'], // 能转化为vw的属性列表
  viewportUnit: 'vw', // 希望使用的视口单位
  fontViewportUnit: 'vw', // 字体使用的视口单位
  selectorBlackList: [], // 需要忽略的CSS选择器，不会转为视口单位，使用原有的px等单位。
  minPixelValue: 1, // 设置最小的转换数值，如果为1的话，只有大于1的值会被转换
  mediaQuery: true, // 媒体查询里的单位是否需要转换单位
  replace: true, //  是否直接更换属性值，而不添加备用属性
  // exclude: [/node_modules\/element-plus/], // 忽略某些文件夹下的文件或特定文件，例如 'node_modules' 下的文件
  include: [], // 如果设置了include，那将只有匹配到的文件才会被转换
  landscape: false, // 是否添加根据 landscapeWidth 生成的媒体查询条件 @media (orientation: landscape)
  landscapeUnit: 'vw', // 横屏时使用的单位
  landscapeWidth: 1024 // 横屏时使用的视口宽度
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd())
  const isDevelopment = env.VITE_APP_CURRENT_MODE === 'development'
  const useCdn = command === 'build' && !isDevelopment && env.VITE_APP_USE_CDN !== 'false'

  return {
    // 部署在二级目录下，也需要加个二级目录
    base: env.VITE_APP_PUBLIC_PATH,
    plugins: [
      vue(),
      createHtmlPlugin({
        minify: true,
        entry: 'src/main.ts',
        // template: 'public/index.html',
        inject: {
          data: {
            title: 'Vue App',
            //  出现souceMap找不情况，需换链接, 如果是把资源文件放在自己的库中，需下载对应的map文件。
            cdn: {
              css: useCdn ? cdn.css : [],
              js: useCdn ? cdn.js : []
            }
          }
        }
      }).map(plugin => {
        // 先注册 UnoCSS Inspector 等开发工具路由，再执行 HTML 历史路由回退。
        if (plugin && typeof plugin === 'object' && 'configureServer' in plugin && typeof plugin.configureServer === 'function') {
          return {
            ...plugin,
            configureServer: {
              order: 'post' as const,
              handler: plugin.configureServer
            }
          }
        }
        return plugin
      }),
      vueJsx(),
      UnoCSS(),
      command === 'serve' && eslintPlugin({
        include: ['src/**/*.{js,ts,jsx,tsx,vue}'],
        exclude: ['./node\_modules/**', './dist'],
        cache: true
      }),
      compression(),
      visualizer(),
      legacy({
        targets: browserslistConfig,
        additionalLegacyPolyfills: [
          'regenerator-runtime/runtime',
          'core-js/modules/es.array.flat-map.js',
          'core-js/modules/es.object.values.js',
          'core-js/modules/es.promise.finally.js'
        ],
        modernPolyfills: [
          'es.array.flat-map',
          'es.object.values'
        ],
        polyfills: true

      }),
      AutoImport({
        include: [
          /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
          /\.vue$/, /\.vue\?vue/, // .vue
          /\.md$/ // .md
        ],
        imports: [
          'vue',
          {
            'vue-router': [
              'useLink',
              'useRoute',
              'useRouter',
              'onBeforeRouteLeave',
              'onBeforeRouteUpdate',
              'createRouter',
              'createWebHistory'
            ]
          },
          {
            '@vueuse/core': [
              'useStorage'
            ]
          }
        ],
        dts: 'src/auto-import.d.ts',
        vueTemplate: false,
        eslintrc: {
          enabled: true,
          filepath: './.eslintrc-auto-import.json',
          globalsPropValue: true
        }
      }),
      viteMockServe({
        // default
        mockPath: 'src/mock',
        watchFiles: true,
        enable: isDevelopment
      }),
      command === 'serve' && checker({ typescript: true }),
      useCdn && { ...externalGlobals(externalGlobalsConfig), enforce: 'post' }
    ],
    // optimizeDeps: {
    //   // 开发中预先打包，加速这些依赖项的加载和解析，提升开发体验
    //   include: Object.keys(externalGlobalsConfig)
    // },
    css: {
      preprocessorOptions: {
        scss: {
          // 去除 @charset utf-8警告
          charset: false
        }
      },
      postcss: {
        plugins: [
          postcssImport,
          autoprefixer,
          postcsspxtoviewport8plugin(postCssPxToViewportConfig)
        ]
      }
    },

    resolve: { alias: { '@': resolve(import.meta.dirname, 'src') } },
    server: {
      // 指定服务网络,不然只会显示本地的
      host: '0.0.0.0',
      proxy: {
        '/api': {
          target: '127.0.0.1',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '')
        }
      }
    },

    build: {
      outDir: './dist/',
      sourcemap: false,
      cssCodeSplit: true,
      minify: 'oxc',
      chunkSizeWarningLimit: 1000, // chunks 大小限制
      rolldownOptions: {
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]',
          minify: {
            compress: {
              dropConsole: true,
              dropDebugger: true
            }
          }
        },
        external: useCdn ? Object.keys(externalGlobalsConfig) : [],
        checks: {
          bundlerTimings: false
        }
      }
    }
  }
})
