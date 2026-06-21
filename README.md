# NOVA One：前端 Agent 修复实验

这是一个面向首次使用本地编码 Agent 学员的零依赖前端练习。你不需要先学会 JavaScript：先把可见问题描述清楚，让 Agent 检查、修复和验证，再由你判断证据是否充分。

## 打开产品页

让 Agent 执行：

~~~powershell
python -m http.server 8004
~~~

然后访问 http://127.0.0.1:8004。页面由原生 HTML、CSS 和 ES Modules 构成，不需要安装任何依赖。

## 练习目标

NOVA One 提供月光银、雾蓝和石墨黑三种配色。Starter 页面初次打开时正常，但使用配色选择器后，按钮选中态与产品图片、颜色名称会错位。

你的工作不是猜代码，而是指挥 Agent 完成一条可审查的修复链路：

1. 读取项目规则并只读检查；
2. 运行测试、启动页面并复现；
3. 让 Agent 说明根因、范围和计划；
4. 授权最小修改；
5. 核对测试、浏览器行为和完整 diff。

从 [workshop/00-START-HERE.md](workshop/00-START-HERE.md) 开始，任务契约见 [DEMO_TASK.md](DEMO_TASK.md)。需要完成 GitHub 协作闭环时，继续阅读 [workshop/01-GITHUB-PR-FLOW.md](workshop/01-GITHUB-PR-FLOW.md)。

## 验证命令

~~~powershell
npm test
git diff --check
git status --short --branch
~~~

Starter 基线应当恰好有一项失败测试；它是本练习的一部分。修复后全部测试应通过。

## 运行要求

- Node.js 20 或更高版本；
- Python 3（仅用于本地静态服务器）；
- Chrome、Edge、Firefox 或 Safari 的当前版本；
- 不依赖网络，不运行 npm install。

## GitHub 练习方式

公开仓库作为 Template Repository 使用。每组通过 Use this template 创建独立仓库，再让 Agent 创建修复分支、提交、推送并创建目标为 main 的 PR。不要让所有组把同一个修复合并进讲师模板仓库。

PR 会自动运行零依赖测试；Starter 的测试故意失败，正确修复后检查才会变绿。

## 练习终点

完成修改、自动测试、浏览器验收和 diff 审查后，由人确认提交范围。随后提交并推送独立分支、创建 PR；等待同伴审查和检查通过后再合并。
