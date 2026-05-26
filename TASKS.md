# 版权素材授权到期协同工作台 - 任务列表

## 仓库级信息

- repo_url: 本地仓库
- repo_type: frontend
- language: TypeScript
- dockerfile: Dockerfile 已创建
- repo: 当前目录即为 repo
- environment_notes: React + TypeScript + Vite + Mantine UI 项目
- task_count: 10

---

## Prompt 列表

### Prompt 1
- prompt_index: 1
- prompt: "在 DashboardPage.tsx 中，我注意到统计卡片部分没有处理 API 请求失败的情况。请添加错误处理机制，当 API 调用失败时显示用户友好的错误提示。"
- difficulty: 简单
- category: Bug 修复 / 调试
- tech_stack: React, TypeScript, Mantine UI
- module_tags: DashboardPage, 错误处理

### Prompt 2
- prompt_index: 2
- prompt: "MaterialLedgerPage.tsx 中的素材表格缺少搜索功能。请添加一个搜索输入框，允许用户通过素材名称进行模糊搜索，同时保持现有的类型筛选功能正常工作。"
- difficulty: 中等
- category: 功能迭代
- tech_stack: React, TypeScript, Mantine UI
- module_tags: MaterialLedgerPage, 搜索功能

### Prompt 3
- prompt_index: 3
- prompt: "请为 MaterialLedgerPage 组件添加单元测试，参考 DashboardPage.test.tsx 的测试结构，测试要点包括：页面标题是否正确渲染、筛选功能是否正常工作。"
- difficulty: 中等
- category: 测试
- tech_stack: React, TypeScript, Vitest, Testing Library
- module_tags: MaterialLedgerPage, 测试

### Prompt 4
- prompt_index: 4
- prompt: "我需要在 DashboardPage 上添加一个新的图表，显示即将到期合同的分布（按 30 天内、90 天内、超过 90 天分组）。使用 Mantine Charts 的 AreaChart 组件来实现。"
- difficulty: 中等
- category: 代码生成
- tech_stack: React, TypeScript, Mantine Charts, Recharts
- module_tags: DashboardPage, 图表, 合同

### Prompt 5
- prompt_index: 5
- prompt: "在 types/index.ts 中，我想为 Material 类型添加一个新字段 'last_checked_at' 表示最后检查时间，并在 MaterialLedgerPage 中将其显示在表格的新列中。"
- difficulty: 简单
- category: 功能迭代
- tech_stack: TypeScript
- module_tags: types/index.ts, MaterialLedgerPage

### Prompt 6
- prompt_index: 6
- prompt: "请分析一下 api.ts 中的 API 请求封装，指出当前实现的优缺点，并提出至少 3 个改进建议（如添加请求取消、超时处理、缓存机制等）。"
- difficulty: 简单
- category: 代码理解与分析
- tech_stack: TypeScript, Fetch API
- module_tags: services/api.ts

### Prompt 7
- prompt_index: 7
- prompt: "MaterialLedgerPage.tsx 中的 typeMap 和 levelColor 映射表现在是硬编码在组件内部的，请将其重构为单独的常量文件，然后在组件中引入使用。"
- difficulty: 简单
- category: 代码重构
- tech_stack: TypeScript, React
- module_tags: MaterialLedgerPage

### Prompt 8
- prompt_index: 8
- prompt: "请为 DashboardPage 中的统计卡片添加加载状态，使用 Mantine 的 Skeleton 组件，在数据加载完成前显示骨架屏，提升用户体验。"
- difficulty: 简单
- category: 功能迭代
- tech_stack: React, TypeScript, Mantine UI
- module_tags: DashboardPage, 加载状态

### Prompt 9
- prompt_index: 9
- prompt: "在 api.ts 中，materialsApi 缺少批量删除的功能。请添加一个批量删除的 API 方法 batchRemove，接受一个 id 数组作为参数，并正确处理请求。"
- difficulty: 中等
- category: 代码生成
- tech_stack: TypeScript, Fetch API
- module_tags: services/api.ts, materialsApi

### Prompt 10
- prompt_index: 10
- prompt: "请为 App.tsx 中的导航菜单添加一个面包屑组件（使用 Mantine 的 Breadcrumbs），显示当前页面的路径，让用户知道自己在哪个页面。"
- difficulty: 中等
- category: 功能迭代
- tech_stack: React, TypeScript, Mantine UI, React Router
- module_tags: App.tsx, 导航, 面包屑

---

## Rollout 说明

每条 prompt 需要在 Trae 中打开容器后，使用以下 5 个模型各跑 1 次：

1. DeepSeek-V3.1-Terminus
2. kimi k2.6
3. Minmax m2.7
4. GLM-5.1
5. Doubao-Seed-2.0-Code
