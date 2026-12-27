# 使用说明

双击 [index.html](index.html)，在 Chrome 或 Safari 中按 Control + Command + F 全屏。无需安装或启动服务。时间以北京为准，点击月份标题回到本月。

- **配置**　编辑 [config.js](config.js) 后刷新。日期用 YYYY-MM-DD。阶段从第 1 天起算，结束日计入进度。阶段、事件和初始便签均为示例，可自行替换或清空。annual 为 true 时从指定年份开始每年重复。
- **便签**　点击正文编辑，自动保存，点击外部或按 Esc 查看排版。支持一、二级标题、短横线列表、粗体、删除线与分隔线。↧ 导出 UTF-8 文本，↥ 导入 txt 或 md 并替换当前内容。浏览器可能按文件路径隔离或限制本地存储，移动文件、清除数据或更换浏览器前请先导出。避免隐私窗口和多个标签同时编辑。
- **照片**　将图片放入 assets/photography/，在 photography.images 中登记相对路径、标题、地点、年份与裁切位置。daily 按天轮换，weekly 每周一切换。随附的两张图片由 OpenAI ImageGen 为本项目生成，属于模拟摄影作品。
- **天气**　默认每小时向 [Open-Meteo](https://open-meteo.com/) 请求配置地点的天气。离线时标记 Cached 或隐藏。将 modules.weather 设为 false 可完全关闭网络请求。

---

# Pinboard — A Personal Digital Calendar

## 1. Overview

设计并实现一个常驻桌面的个人电子日历，结合传统纸质日历、冰箱贴、私人笔记与摄影画册的特点。

运行设备为一台闲置的 MacBook Pro 13-inch 2019，长期放置于主力电脑左侧，浏览器全屏展示。

它是一件具有实用功能的桌面陈设。大部分时间用于被动展示信息，偶尔允许用户直接在页面上书写、修改计划与临时记录。

产品应当具有优秀的视觉设计、极低的运行负载和极低的长期维护成本。

## 2. Design Philosophy

- Minimalist
- Elegant
- Quiet
- Timeless
- Functional
- Personal but understated

通过展示的内容、字体、排版、摄影与色彩体现个人品味。

避免明显的软件产品感和过度设计。

不出现：

- 用户姓名
- 产品名称或 Logo
- 欢迎语
- 励志语录
- 个人宣言
- 多余的装饰性文字
- Emoji
- 广告
- 无意义的交互组件

视觉参考：

- Glance — https://github.com/glanceapp/glance
- Apple macOS
- Braun / Dieter Rams
- Swiss International Typographic Style
- Monocle
- Traditional Printed Calendars

Glance 主要作为信息布局、模块划分与视觉密度的参考，不需要引入其技术架构。

允许设计者在美学与布局方面自由发挥。

## 3. Target Environment

| Item | Specification |
|---|---|
| Device | MacBook Pro 13-inch 2019 |
| Architecture | Intel x86_64 |
| Memory | 8GB |
| Storage | 128GB |
| Display | 2560 × 1600 Retina |
| Aspect Ratio | 16:10 |
| Browser | Chrome / Safari |
| Mode | Fullscreen |
| Language | English |
| Location | Beijing, China |
| Timezone | Asia/Shanghai |

优先适配 13 英寸 MacBook 的实际 CSS 视口，包括 1280 × 800 和 1440 × 900。

正常展示状态下，所有核心内容应在一个屏幕内完整呈现，无需滚动。

## 4. Technical Requirements

使用最简单的技术实现。

- Native HTML
- Native CSS
- Vanilla JavaScript
- LocalStorage
- Local assets

不需要：

- React / Vue
- TypeScript
- Node.js runtime
- npm dependencies
- Backend services
- Database
- Docker
- Build tools
- Authentication
- AI integration

直接双击 `index.html` 即可运行。

除天气等可选外部数据外，全部核心功能支持离线运行。

不依赖外部 CDN 或在线字体。

### Suggested Structure

```text
pinboard/
├── index.html
├── style.css
├── app.js
├── config.js
├── assets/
│   └── photography/
└── README.md
```

允许根据实际需求进行适当调整，保持项目简洁。

## 5. Core Features

### 5.1 Clock & Date

展示当前时间与日期。

- 24-hour clock
- Hour and minute only
- Day of week
- Full date
- ISO week number
- Day of year

示例：

```text
21:36
Sunday, 27 December 2026
Week 52 · Day 361
```

时间应具有足够的视觉权重，便于从侧面快速阅读。

不显示秒钟。

### 5.2 Monthly Calendar

完整的当月月历。

- Monday as the first day of the week
- Current month and year
- Highlight today
- Distinguish weekends subtly
- Muted adjacent-month dates
- Optional event indicators
- Optional previous / next month navigation

支持正确处理跨年、闰年及不同月份的天数。

如果用户临时切换月份，允许通过简单操作返回当月。

可选支持中国农历、节气和节假日，但不得影响主要日历的简洁性。

### 5.3 Time Progress

展示不同时间尺度下的自然进度。

默认包含：

- Month
- Quarter
- Year

可选：

- Week
- Decade

采用克制的进度条、点阵或其他具有设计感的表达形式。

可显示一位小数的百分比。

根据实际时间自动计算，无需手动维护。

### 5.4 Life Chapters

展示当前正在经历的个人阶段。

每个阶段支持：

- Title
- Start date
- Optional end date

展示逻辑：

| Condition | Display |
|---|---|
| Started without end date | Elapsed days |
| Started with end date | Elapsed days and progress |
| Upcoming | Days until start |
| Completed | Hidden by default |

示例：

```text
Fitness · Phase I       Day 126
Driving                 Day 88
Capital Markets         Day 33
Strength & Tennis       In 36 days
```

以上数字仅作为排版示例。

日期与标题统一在配置文件中维护。

对于没有结束日期的长期活动，仅展示已经持续的时间，不强制赋予目标或完成百分比。

### 5.5 Upcoming Events

展示未来重要的日期与倒计时。

例如：

```text
31 Dec    Annual Checkup
01 Jan    New Year
01 Feb    Fitness · Phase II
```

功能要求：

- Automatically sorted by date
- Automatically hide expired events
- Show remaining days
- Show "Today" for today's events
- Optional annual recurrence
- Configurable maximum number of items

默认展示最近的 3–5 项。

### 5.6 Pinboard / Notes

这是整个页面最重要的交互功能。

提供一块可以直接书写的自由区域，类似冰箱上的便签或纸质日历旁的空白位置。

用户可以随时记录：

- 临时计划
- 周末安排
- 购物清单
- 预约事项
- 感兴趣的内容
- 随手产生的想法

交互要求：

- 点击内容区域直接进入编辑状态
- 支持中文及英文输入
- 自动保存
- 离开编辑区域后恢复展示排版
- 刷新页面或重启浏览器后保留内容
- 无需显式保存按钮
- 无需弹窗
- 无需复杂工具栏
- 支持正常的复制、粘贴及撤销

可支持有限的 Markdown 语法：

```markdown
# Weekend

- Saturday 14:00 练车
- Sunday 去一趟宜家

## Something Interesting

Mercedes-Benz W124
Porsche 911

**Important**

~~Completed~~

---
```

Markdown 仅用于基础排版，不需要完整的 Markdown 编辑器。

编辑时显示原始文本，展示时渲染为具有良好排版的内容。

优先确保输入体验自然、稳定，正确处理中文输入法。

内容超出区域时，允许便签区域内部滚动，不影响整体布局。

使用 LocalStorage 保存，提供简单的本地导入与导出功能。

考虑不同浏览器在 `file://` 环境下的存储差异，提供必要的异常提示与备份机制。

### 5.7 Photography / Postcard

展示一张精选摄影作品，作为界面的主要视觉元素之一。

摄影主题：

- Classic automobiles
- Automotive design
- Modern architecture
- Australia / Canberra
- Industrial design
- Infrastructure
- Metropolitan landscapes
- Mountains, forests and roads

摄影风格：

- Natural light
- Muted colours
- Editorial photography
- Film-like texture
- Minimal composition
- No commercial advertising

支持：

- Local photography assets
- Daily or weekly rotation
- Optional title
- Optional location
- Optional year
- Configurable image position

同一个自然日内刷新页面，保持同一张照片。

使用静态图片，不使用视频、GIF 或持续动画。

照片缺失时应优雅降级，不能出现损坏的图片图标。

首版应提供可正常展示的示例素材，使用允许使用的图片并注明来源。

### 5.8 World Clock

默认展示：

- Beijing
- Canberra
- London
- New York

自动处理夏令时与跨日问题。

使用 `Intl.DateTimeFormat` 和 IANA timezone。

保持较低的视觉权重，可放置于页面底部。

### 5.9 Weather

展示北京当前的基础天气信息。

- Current temperature
- Weather condition
- Daily high / low
- Sunrise / sunset
- Optional air quality

优先使用无需 API Key、支持浏览器直接访问的公开天气服务。

更新间隔为 30–60 分钟。

请求失败时展示最近一次缓存数据及适当的过期提示，或隐藏相关信息。

天气服务不可用不得影响其他模块。

## 6. Configuration

所有长期维护的内容集中在 `config.js` 中。

用户不应该为了修改标题、日期、照片或城市而阅读业务逻辑和 DOM 操作代码。

参考配置：

```javascript
const CONFIG = {

  general: {
    locale: "en-GB",
    timezone: "Asia/Shanghai",
    weekStartsOn: 1,
  },

  titles: {
    calendar: "Calendar",
    progress: "Progress",
    chapters: "Chapters",
    events: "Upcoming",
    notes: "Notes",
    gallery: "Postcard",
    worldClock: "Elsewhere",
  },

  modules: {
    calendar: true,
    progress: true,
    chapters: true,
    events: true,
    notes: true,
    gallery: true,
    worldClock: true,
    weather: true,
  },

  progress: [
    "month",
    "quarter",
    "year",
  ],

  chapters: [
    {
      title: "Fitness · Phase I",
      start: "2026-08-24",
      end: "2027-02-01",
    },
    {
      title: "Driving",
      start: "2026-10-01",
    },
    {
      title: "Capital Markets",
      start: "2026-11-25",
    },
    {
      title: "Strength & Tennis",
      start: "2027-02-01",
    },
  ],

  events: [
    {
      title: "Annual Checkup",
      date: "2026-12-31",
    },
    {
      title: "New Year",
      date: "2027-01-01",
      annual: true,
    },
    {
      title: "Fitness · Phase II",
      date: "2027-02-01",
    },
  ],

  cities: [
    {
      name: "Beijing",
      zone: "Asia/Shanghai",
    },
    {
      name: "Canberra",
      zone: "Australia/Sydney",
    },
    {
      name: "London",
      zone: "Europe/London",
    },
    {
      name: "New York",
      zone: "America/New_York",
    },
  ],

  weather: {
    latitude: 39.9042,
    longitude: 116.4074,
    refreshMinutes: 60,
  },

  photography: {
    rotation: "daily",
    images: [
      {
        file: "assets/photography/001.jpg",
        title: "Porsche 911 Carrera",
        caption: "Stuttgart, Germany",
      },
      {
        file: "assets/photography/002.jpg",
        title: "Lake Burley Griffin",
        caption: "Canberra, Australia",
      },
    ],
  },

};
```

配置中的部分日期与图片仅为示例。

要求配置文件具有清晰的分区、注释和默认值。

空数组、关闭模块或缺失可选字段时，页面仍应保持完整、美观。

## 7. Visual Design

视觉设计是本项目最重要的部分之一。

允许在满足功能需求的基础上自主探索设计方案。

### 7.1 Layout

优先考虑非对称三栏布局，参考 Glance。

建议的信息分配：

| Left | Centre | Right |
|---|---|---|
| Clock | Photography | Time Progress |
| Date | | Life Chapters |
| Calendar | Editable Notes | Upcoming Events |
| Weather | | World Clock |

以上仅为初始参考，不强制使用三栏。

可以尝试其他更优秀的布局。

核心要求：

- Clear visual hierarchy
- Balanced whitespace
- Consistent alignment
- Comfortable information density
- Strong typography
- Legibility from a distance
- Single-screen experience

避免将每个模块都设计成独立的浮动卡片。

### 7.2 Colour Palette

优先考虑低饱和度的暖色深色主题。

参考颜色：

```css
:root {
  --background: #111210;
  --surface: #191A18;
  --primary: #E8E6DF;
  --secondary: #9A9C95;
  --muted: #747770;
  --accent: #C17E58;
  --divider: #30322E;
}
```

颜色允许调整。

避免：

- 纯黑纯白的过度对比
- 大面积高饱和色
- 霓虹灯
- 发光效果
- 玻璃拟态
- 复杂渐变
- 过多阴影
- 大量圆角卡片

### 7.3 Typography

充分利用 macOS 自带字体。

参考：

| Usage | Font |
|---|---|
| Main Clock | SF Pro Display Light |
| General Text | SF Pro / Helvetica Neue |
| Calendar | SF Pro Text |
| Numeric Data | SF Mono / Tabular Figures |
| English Notes | Georgia / New York |
| Chinese Notes | Songti SC / PingFang SC |
| Photography Caption | Georgia Italic |

允许根据实际视觉效果调整。

自动生成的信息应具有清晰、理性的排版。

用户书写的内容可以采用更具人文气息的字体，与其他区域产生自然差异。

统一使用 CSS Variables 管理字体、字号、颜色和间距。

## 8. Performance

目标设备存在明显的散热与风扇噪音问题。

低功耗、低温、安静是重要的验收指标。

要求：

- No video backgrounds
- No continuous animations
- No WebGL
- No continuous requestAnimationFrame
- No high-frequency polling
- No unnecessary network requests
- No unnecessary DOM reconstruction

更新策略：

| Component | Frequency |
|---|---|
| Clock | Every minute |
| World Clock | Every minute |
| Progress | Every minute |
| Calendar | Daily |
| Chapters | Daily |
| Events | Daily |
| Photography | Daily / Weekly |
| Weather | Every 30–60 minutes |
| Notes | On user input |

电脑从休眠恢复、页面重新获得焦点时，自动校准时间及过期数据。

页面处于静止状态时，应尽可能接近普通静态 HTML 的资源消耗。

不主动阻止操作系统休眠。

## 9. Scope Boundaries

第一版不需要：

- 用户账户
- 云端同步
- AI 功能
- 新闻聚合
- 股票行情
- 系统性能监控
- 复杂任务管理
- 推送通知
- 拖拽布局
- 可视化配置后台
- 多页面应用
- 社交功能

避免过度工程化。

## 10. Acceptance Criteria

- 双击 index.html 即可正常运行。
- 无需安装任何依赖。
- 断网后核心功能可用。
- MacBook 16:10 全屏下布局完整。
- 正常展示状态无需页面滚动。
- 日期、月历、时间进度计算准确。
- 世界时钟正确处理夏令时。
- 支持直接编辑便签并自动保存。
- 中文输入体验正常。
- 支持便签备份与恢复。
- 所有长期内容可以通过 config.js 修改。
- 本地摄影可以自动轮换。
- 天气请求失败不影响整体使用。
- 无持续高负载计算。
- 无明显的占位符、调试信息和未完成组件。
- 提供简洁的 README.md，说明运行、内容配置、照片维护和便签备份方式。

## 11. Development Instructions

直接完成一个可运行、具有完整视觉设计的第一版。

不需要先搭建复杂架构，也不需要停留在设计说明阶段。

在功能完整的前提下，将主要精力投入以下方面：

1. 美学与整体视觉效果。
2. 信息布局和阅读舒适度。
3. 字体与细节排版。
4. 便签的自然书写体验。
5. 长期运行的稳定性与低资源消耗。
6. 配置文件的可维护性。

完成后，在不同的 16:10 浏览器视口下进行实际渲染检查，检查溢出、遮挡、对齐、留白及字体表现，并根据结果进行必要的视觉调整。

最终目标是一件能够长期放置在书桌上、安静运行、偶尔书写、值得每天观看的数字生活物件。