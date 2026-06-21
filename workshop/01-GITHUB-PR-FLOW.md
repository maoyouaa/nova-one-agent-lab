# 从模板仓库完成一次 Pull Request

公开模板仓库只保存故意带问题的 Starter。每组应创建自己的仓库副本，在副本中修复和合并；不要让所有组向同一个上游 main 合并同一答案。

## 讲师准备

1. 将 Starter 发布为 GitHub Template Repository。
2. 确认模板不包含 instructor-only 目录或 solution.patch。
3. 用测试账号通过 Use this template 创建一次仓库。
4. 在测试仓库创建修复分支和 PR，确认 PR Check 由失败变为通过。

GitHub 的模板功能只复制仓库内容，不复制讲师仓库的分支保护设置。若要强制禁止直接推送，应在每组仓库中单独为 main 配置 Ruleset。

## 每组创建仓库

1. 点击模板仓库的 Use this template。
2. 仓库命名为 nova-one-lab-team-组号。
3. 克隆该组仓库，不要直接克隆讲师模板后向上游提交答案。
4. 让 Agent 检查 Git 状态并创建 fix/nova-finish-姓名 分支。

## 修复与 PR

1. 先创建 Bug Issue，记录页面现象、复现步骤和失败测试。
2. 在修复分支上完成最小修改。
3. 检查 npm test、git diff 和 git diff --check。
4. 由人确认后再提交并推送分支。
5. 创建目标为 main 的 PR，并在正文中关联 Issue。
6. 等待 PR Check 通过，由另一位学员审查 Files changed。
7. 审查者批准后，由学员在 GitHub 页面合并。
8. 拉取最新 main，再运行一次 npm test。

## 推荐分工

- 操作者：向 Agent 描述目标并执行本地流程；
- 审查者：核对 Issue、diff、测试与 PR；
- 记录者：记录提示词、Agent 偏差和人工决策。

两人小组可合并审查者与记录者角色。
