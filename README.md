# 如意数据大屏 (RuyiBigScreen)

一个基于 Vue3 + TypeScript + ECharts 的数据可视化大屏项目，纯前端实现，默认使用 Mock 数据，可无缝切换真实后端 API。

## 技术栈

| 分类 | 技术 | 作用 |
|------|------|------|
| 构建框架 | Vite + Vue3 | 前端工程构建、页面开发 |
| 类型系统 | TypeScript | 类型校验、接口定义 |
| 可视化图表 | ECharts | 折线、饼图、柱状图、雷达、拓扑图 |
| 状态管理 | Pinia | 全局存储大屏所有数据、页面加载状态 |
| 网络请求 | Axios | 对接真实后端 API |
| Mock 模拟 | MSW | 本地拦截请求，返回模拟数据 |
| 单元测试 | Vitest | 工具函数、服务层逻辑测试 |
| E2E 自动化 | Playwright | 页面渲染校验、自动截图 |
| 代码规范 | ESLint + Prettier + Stylelint | 统一代码、样式格式 |

## 项目结构

```
RuyiBigScreen/
├── docs/                     # 文档资源
│   └── screenshots/          # Playwright自动截图
├── scripts/                  # 自动化脚本
│   └── capture-dashboard.mjs # 大屏截图脚本
├── src/                      # 核心业务源码
│   ├── app/                  # 应用入口、全局配置
│   ├── assets/               # 静态资源：背景图、全局样式、字体
│   ├── charts/               # ECharts图表组件
│   ├── components/           # 通用公共UI组件
│   ├── layouts/              # 大屏整体布局
│   ├── logs/                 # 日志封装工具
│   ├── mocks/                # MSW本地Mock数据
│   ├── services/             # 数据服务分层
│   ├── stores/               # Pinia全局状态管理
│   ├── tests/                # 测试代码
│   ├── types/                # TS全局类型定义
│   └── utils/                # 通用工具函数
├── .eslintrc.js              # ESLint代码规范校验
├── .prettierrc               # 代码格式化
├── .stylelintrc              # 样式规范校验
├── vite.config.ts            # Vite构建配置
├── package.json              # 依赖、脚本命令
└── README.md                 # 项目说明文档
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://127.0.0.1:10001 查看大屏效果。

### 构建生产版本

```bash
npm run build
```

## 常用命令

```bash
# 启动开发服务
npm run dev

# 代码格式化
npm run format

# 代码规范检查
npm run lint

# 单元测试
npm run test

# E2E自动化测试
npm run test:e2e

# 打包生产文件
npm run build

# 大屏自动截图
npm run screenshot
```

## 切换真实后端 API

修改 `.env` 文件：

```env
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://your-api-server.com
```

服务层会自动切换为 Axios 请求后端，无需修改页面组件代码。

## 项目特点

1. **纯前端架构**：默认使用 Mock 数据，无需后端即可运行
2. **类型安全**：完整的 TypeScript 类型定义
3. **响应式布局**：ECharts 图表自动适配窗口大小
4. **分层架构**：数据服务、状态管理、视图组件分离
5. **自动化测试**：Vitest 单元测试 + Playwright E2E 测试
