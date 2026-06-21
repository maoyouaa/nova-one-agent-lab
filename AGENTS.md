# 项目规则

## 工作方式

- 开始时读取 README.md、DEMO_TASK.md 和 workshop/00-START-HERE.md。
- 首轮只读检查，不修改文件；说明现状、复现方式、风险和实施计划。
- 实施前创建语义清楚的独立修复分支，不直接在 main 修改。
- 只修复任务描述的配色行为，不做无关重构、格式化、重命名或视觉调整。
- Windows 环境优先使用 PowerShell 7；所有文本文件保持 UTF-8。

## 常用命令

- 测试：npm test
- 本地页面：python -m http.server 8004
- Git 状态：git status --short --branch
- 修改证据：git diff 和 git diff --check

## 不可越过的边界

- 不添加或更新第三方依赖，不运行 npm install。
- 不替换、编辑或重新生成 assets/ 中的产品图片。
- 不重做页面设计，不修改产品文案和配色名称。
- 保持原生按钮、键盘操作、aria-pressed 和 reduced-motion 支持。
- 行为修复必须保留或增强自动测试；不能删除、跳过或弱化失败断言。
- 不提交密钥、个人信息、本机配置或生成文件。

## 停止点与 GitHub 操作

完成后运行全部测试，实际验证三种配色，展示完整 diff、验证结果、风险和未完成项。提交前等待人工确认；推送、创建 PR 和合并前分别说明目标与影响。Agent 不得自行合并 PR。
