# UnoCSS presetWind3 常用类速查

适用于本项目使用的 UnoCSS 66.14.0 和 `presetWind3`。Vue 模板与 TSX 都可以通过 `class` 使用这些原子类。

## 1. 尺寸与单位

本项目按照 1920px 设计稿进行 vw 适配。间距、宽高、字号等数字类使用设计稿像素值，`presetRemToPx` 会将预设中使用 rem 的尺寸转换为 px，再由 PostCSS 转为 vw。

| 类名 | 对应设计稿尺寸 | 生成的 CSS 值 |
| --- | --- | --- |
| `m-16` | 外边距 16px | 0.83333vw |
| `px-36` | 左右内边距 36px | 1.875vw |
| `w-500` | 宽度 500px | 26.04167vw |
| `text-14` | 字号 14px | 0.72917vw |
| `border` | 边框宽度 1px | 1px |

换算公式为 `vw = px / 1920 × 100`。项目配置会保留绝对值不超过 1px 的尺寸。

## 2. 布局与对齐

| 类名 | 作用 |
| --- | --- |
| `block`、`inline-block`、`hidden` | 块级、行内块、隐藏 |
| `flex`、`inline-flex` | Flex 布局 |
| `flex-row`、`flex-col`、`flex-wrap` | 横向、纵向、换行 |
| `flex-1`、`flex-none`、`shrink-0` | 占据剩余空间、禁止伸缩、禁止收缩 |
| `items-start`、`items-center`、`items-end` | 交叉轴起点、居中、末端对齐 |
| `justify-center`、`justify-between`、`justify-end` | 主轴居中、两端、末端对齐 |
| `grid grid-cols-3` | 三列网格布局 |
| `gap-16`、`gap-x-8`、`gap-y-12` | 间隙、横向间隙、纵向间隙 |

## 3. 间距、宽高与定位

| 类名 | 作用 |
| --- | --- |
| `p-16`、`px-24`、`py-8` | 四周、左右、上下内边距 |
| `pt-12`、`pr-8`、`pb-16`、`pl-8` | 上、右、下、左内边距 |
| `m-16`、`my-16`、`mt-8`、`mb-12` | 四周、上下、上、下外边距 |
| `mx-auto`、`-mt-8` | 水平自动外边距、负上外边距 |
| `w-500`、`h-40`、`size-24` | 宽度、高度、相同宽高 |
| `min-w-120`、`max-w-800`、`min-h-80` | 最小宽度、最大宽度、最小高度 |
| `w-full`、`h-full`、`w-1/2`、`h-screen` | 100% 宽度、100% 高度、50% 宽度、视口高度 |
| `relative`、`absolute`、`fixed`、`sticky` | CSS 定位方式 |
| `top-0`、`left-16`、`right-0`、`bottom-0` | 定位偏移 |
| `inset-0`、`z-10` | 四边偏移为 0、层级 |
| `overflow-hidden`、`overflow-auto`、`overflow-y-auto` | 溢出隐藏、自动滚动、纵向滚动 |

## 4. 文字与字体

| 类名 | 作用 |
| --- | --- |
| `text-left`、`text-center`、`text-right` | 左对齐、居中、右对齐 |
| `text-14` | 14px 字号 |
| `font-medium`、`font-bold` | 中等字重、加粗 |
| `leading-24` | 24px 行高 |
| `truncate` | 单行溢出显示省略号 |
| `whitespace-nowrap`、`break-all` | 禁止换行、单词内换行 |
| `line-clamp-2` | 两行文本截断 |

项目自定义字号使用 CSS 变量，支持通过主题调整。

| 类名 | 字号 | 行高 |
| --- | --- | --- |
| `text-small` | 12px | 16px |
| `text-base` | 14px | 20px |
| `text-medium` | 16px | 24px |
| `text-large` | 18px | 28px |
| `text-extra-large` | 20px | 30px |

## 5. 颜色、边框与圆角

| 类名 | 作用 |
| --- | --- |
| `bg-primary` | 主题背景色 |
| `bg-primary-10` 至 `bg-primary-90` | 主题色，透明度从 10% 到 90%，每级间隔 10% |
| `bg-white`、`bg-gray-50`、`text-black` | 白色背景、浅灰背景、黑色文字 |
| `text-primary`、`text-regular`、`text-secondary`、`text-placeholder` | 主要、常规、次要、占位文字颜色 |
| `text-theme`、`text-danger` | 主题文字色、危险文字色 |
| `border border-solid`、`border-dashed` | 1px 实线边框、虚线边框样式 |
| `border-2`、`border-t`、`border-b` | 2px 边框、顶部边框、底部边框 |
| `border-base`、`border-light`、`border-lighter`、`border-extra-light` | 项目四级边框颜色 |
| `rounded-none`、`rounded-sm`、`rounded` | 0px、4px、8px 圆角 |
| `rounded-md`、`rounded-lg`、`rounded-large` | 16px、24px、32px 圆角 |
| `rounded-12`、`rounded-full` | 12px 圆角、胶囊形或圆形 |
| `shadow`、`shadow-md` | 默认阴影、中等阴影 |
| `opacity-50` | 元素透明度 50% |

本项目省略全局 CSS Reset，因此使用边框时要明确设置线型，例如 `border border-solid border-base`。

## 6. 状态、响应式和其他常用类

| 类名 | 作用 |
| --- | --- |
| `hover:bg-primary-10` | 鼠标悬停时改变背景 |
| `focus:border-blue-500` | 获得焦点时改变边框颜色 |
| `disabled:opacity-50` | 禁用时半透明 |
| `group-hover:text-primary` | 父元素具有 `group` 类且悬停时改变文字颜色 |
| `sm:flex-row`、`md:grid-cols-3` | 按预设断点应用样式 |
| `dark:bg-gray-900` | 父级启用 `dark` 类时应用暗色背景 |
| `cursor-pointer`、`select-none` | 手型光标、禁止选择文字 |
| `transition-colors duration-200` | 200ms 颜色过渡 |
| `rotate-45`、`translate-x-16`、`scale-105` | 旋转、平移、缩放 |

还可以通过方括号输入任意 CSS 值。

| 类名 | 作用 |
| --- | --- |
| `w-[calc(100%_-_32px)]` | 宽度为 100% 减去 32px |
| `text-[#ff6600]` | 自定义文字颜色 |
| `bg-[var(--color-success)]` | 使用已有成功色变量 |

## 7. 组合示例

```html
<div class="flex items-center justify-between p-16 rounded bg-white border border-solid border-base">
  <span class="text-base text-regular">内容</span>
  <button class="px-16 py-8 rounded bg-primary text-white">确定</button>
</div>
```

在 Vue 或 TSX 中可直接使用上面的类名组合。动态类名建议写成完整字符串，方便 UnoCSS 扫描。

## 8. 本地查询

运行 `pnpm dev` 后，打开 [UnoCSS Inspector - Docs](http://localhost:5173/__unocss/#/docs)。可以通过类名或 CSS 属性搜索项目支持的类，例如 `px-36`、`display:flex`、`background-color`。Inspector 显示 UnoCSS 生成的 CSS，页面实际样式还会经过 PostCSS 处理。

项目主题定义位于 [uno.config.ts](../uno.config.ts)，颜色和字号变量位于 [src/assets/css/index.css](../src/assets/css/index.css)。

参考资料为 [Wind3 官方预设文档](https://unocss.dev/presets/wind3) 和 [Rem to px 预设文档](https://unocss.dev/presets/rem-to-px)。
