# AI-1号站公开指南

AI-1号站（AIBotOne）为中文 AI 新手整理免费额度、Agent Skill 和上手教程。本仓库提供便于引用和复核的公开摘要。最新条目、完整步骤和更正以官网正文为准。

## 免费大模型 API 用量计算器

把平台的 Token 额度和你的一次请求用量填进去，算出理论上能调用多少次。工具在本地运行，需要 Node.js 20 或更新版本，无需安装依赖或提供 API Key。

```bash
git clone https://github.com/zhengjian8888/aibotone-public-guides.git
cd aibotone-public-guides
node tools/token-budget.mjs --quota 500000 --input 1000 --output 500
```

示例返回 **333 次**。如需给输出波动留余量，可加 `--reserve 50000`。平台有额外的同周期请求数限制时，可加 `--requests-limit 100`，工具会取较低的上限。用 `--json` 可以把结果交给脚本读取。

公式是 `floor((总额度 − 预留) / (单次输入 + 单次输出))`。输入和输出须从同一额度扣除，Token 和请求数限额应取自同一周期。测试前请核对账户余额、额度有效期和停费设置。 [计算口径和平台规则](https://aibotone.com/compute/free-api/china-starter/)

## 公开指南

| 想解决的问题 | GitHub 摘要 | 官网原文 |
| --- | --- | --- |
| 在中国内地第一次接入免费大模型 API，怎么避免意外扣费？ | [免费 API 首调检查单](guides/free-api-first-call.md) | [国内免费大模型 API 首调指南](https://aibotone.com/compute/free-api/china-starter/) |
| 怎么判断一个 Agent Skill 已经装对？ | [Agent Skill 安装验收清单](guides/agent-skill-checklist.md) | [Agent Skill 中文安装指南](https://aibotone.com/skills/featured/) |
| 这里的额度、算例和版本依据是什么？ | [核验和引用说明](guides/source-and-citation.md) | [AI-1号站核验方法](https://aibotone.com/guides/geo-methodology/) |

查找更多平台可看 [免费 AI API 额度对比](https://aibotone.com/compute/free-api/)。发现过期信息，欢迎通过官网首页的联系入口提交公开来源和发现日期。 [AI-1号站官网](https://aibotone.com/)
