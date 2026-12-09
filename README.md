# 甜橙发票查验 Skill

**让 AI Agent 拥有发票查验能力，让发票验真和票据整理变得更简单。**

甜橙发票查验 Skill 是一款面向 AI Agent 的发票查验工具，通过调用甜橙发票查验服务，帮助用户利用自然语言完成发票真伪查验、批量发票处理、发票信息提取和查验截图导出等工作。

无论是单张发票查验，还是一次性处理大量发票，都可以通过 AI 完成相应操作，减少重复性的人工查验和信息整理工作。

## ✨ 能帮你解决什么问题？

### 1. 发票真伪查验繁琐

不需要再逐张打开查验网站、手动输入发票信息。通过 AI 即可发起发票查验，获取发票真伪及查验结果。

### 2. 大量发票需要批量处理

面对几十张甚至几百张发票，不必再逐张操作。支持批量发票查验，减少重复劳动，提高财务工作效率。

### 3. 发票信息整理耗时

自动获取发票查验结果及完整发票信息，帮助提取发票代码、发票号码、开票日期、金额、税额、购买方、销售方等信息，方便后续汇总整理。

### 4. 查验凭证收集麻烦

支持导出发票查验截图，减少人工逐张保存查验凭证的工作，方便财务审核和资料留存。

### 5. 财务票据整理困难

将发票查验、信息提取和资料整理融入 AI 工作流，辅助完成报销审核、票据整理和归档。

## 🚀 核心功能

- **发票真伪查验**：查询发票真伪，获取查验结果。
- **批量发票查验**：支持批量处理多张发票。
- **发票信息提取**：获取完整发票信息，方便整理和汇总。
- **查验截图导出**：导出发票查验截图，方便审核和留存。
- **查验结果获取**：获取发票查验详情及相关数据。

## 💡 使用场景

### 场景一：批量查验发票

用户可以直接告诉 AI：

> 帮我查验这些发票，整理所有发票的查验结果，并导出查验截图。

AI 自动完成发票识别、信息提取、批量查验和结果整理。

### 场景二：提取发票信息

> 帮我提取这些发票的完整信息，包括发票号码、开票日期、金额、税额、购买方和销售方，并整理成表格。

AI 自动获取发票信息，帮助用户快速完成数据整理。

### 场景三：批量导出查验截图

> 帮我把这些发票全部查验一遍，并将查验截图导出，方便后续报销审核。

AI 自动执行查验任务，并根据查验结果导出相应截图。

### 场景四：发票查验与资料整理

> 帮我查验这批报销发票，整理发票信息和查验结果，方便我核对报销资料。

利用 AI 将发票查验和信息整理串联起来，减少人工重复操作。



## 🛠️ 使用方法

安装完成后，在支持 Skills 的 AI Agent 中，直接使用自然语言描述你的发票查验需求即可。

例如：

```text
请帮我批量查验这些发票，
获取完整发票信息，并导出查验截图。
```

AI 会根据任务需求调用甜橙发票查验 Skill 完成相应操作。(AI 会自动识别发票类型、收集必要参数（号码、日期、金额/校验码）、调用查验并给出完整票面信息与报销建议（是否作废/红冲）。)


## 📦 安装方法

### 方式一：一条命令（推荐）

在终端里执行，按提示选择你用的 agent：

```bash
npx skills add invoiceVer/Invoice-Verification-skill
```

### 方式二：对你的 AI 说这段话

在任意支持技能的 agent 里新开一个工作区，把下面这段话原样发给它，它会自己下载、安装并开始工作：

```text
你需要在当前工作区安装并使用「甜橙发票查验」技能（tcfpcy）。它能实时核验中国发票真伪（增值税发票、数电票、财政票据、火车票/机票行程单，支持 PDF/OFD 文件与图片自动解析），并能保存税局查验截图、导出查验台账、下载发票原件。

1. 下载技能包：https://fpzwcx.com/tcfpcy.zip（下载不了就告诉我，我手动下载后放进工作区）。
2. 解压到当前 agent 的项目级技能目录（zip 根目录已经是 tcfpcy/，直接解压，不要再套一层；没有 unzip 时 Windows 用 tar -xf，或用 PowerShell Expand-Archive）。技能目录：Claude Code / OpenCode / GitHub Copilot → .claude/skills/；Cursor → .cursor/skills/；Codex → .agents/skills/；WorkBuddy → .workbuddy/ 下你加载技能的目录；CodeBuddy → .codebuddy/skills/；Gemini CLI → .gemini/skills/；其他 Agent → 自身技能目录，无法确定时放 .agents/skills/。解压后应存在 <技能目录>/tcfpcy/SKILL.md。
3. 读取 <技能目录>/tcfpcy/SKILL.md 并按它执行（本次会话直接读取执行即可）。命令里的 scripts/tcfpcy.mjs 相对于该技能目录，当前工作目录保持为工作区根目录。第一步：node <技能目录>/tcfpcy/scripts/tcfpcy.mjs config；configured: false 时向用户说明并索取 AppCode，拿到后执行 config --save <AppCode>，再进入查验流程。
4. 规则：查验成功才计费，查无此票/查验失败不计费；票面要素不全时向用户索要，不要猜测或编造查验结果；AppCode 只保存在用户本机，不要写进项目文件或日志；通用定额、浙江、江苏通行费、云南区块链等特殊票种需要 MCP 通道，当前会话没有对应工具时如实告知用户。
```

### 方式三：手动安装

1. 点本仓库的 **Code → Download ZIP**，解压后把仓库文件夹改名为 `tcfpcy/`（或 `git clone` 后把目录改名为 `tcfpcy/`）
2. 把整个 `tcfpcy/` 目录放进你所用的 agent 的技能目录（见下表），例如 Claude Code 放到 `~/.claude/skills/tcfpcy/`，保证 `~/.claude/skills/tcfpcy/SKILL.md` 存在
3. 新开一个会话，直接说"帮我查验这张发票"；支持斜杠命令的 agent 也可以用 `/tcfpcy`

| Agent | 项目级（当前工作区） | 用户级（所有项目） | 依据 |
|---|---|---|---|
| Claude Code | `.claude/skills/tcfpcy/` | `~/.claude/skills/tcfpcy/` | 官方文档 |
| OpenCode | `.opencode/skills/tcfpcy/`（也读 `.claude/skills/`、`.agents/skills/`） | `~/.config/opencode/skills/tcfpcy/`（也读 `~/.claude/skills/`、`~/.agents/skills/`） | 官方文档 |
| GitHub Copilot | `.github/skills/tcfpcy/`（也读 `.claude/skills/`、`.agents/skills/`） | `~/.copilot/skills/tcfpcy/`（或 `~/.agents/skills/`） | 官方文档 |
| Codex | `.agents/skills/tcfpcy/` | `~/.codex/skills/tcfpcy/` | 官方扩展源码 |
| Gemini CLI | `.gemini/skills/tcfpcy/` | `~/.gemini/skills/tcfpcy/` | CLI 源码 |
| Cursor | `.cursor/skills/tcfpcy/`（也读 `.claude/skills/`） | `~/.cursor/skills/tcfpcy/` | 待核实 |
| WorkBuddy | `.workbuddy/` | 技能市场安装 | 待核实 |
| CodeBuddy | `.codebuddy/skills/tcfpcy/` | `~/.codebuddy/skills/tcfpcy/` | 待核实 |
| 其他（Trae、Qoder、iFlow、Qwen Code 等） | 自身技能目录；无法确定时用 `.agents/skills/tcfpcy/` | `~/.agents/skills/tcfpcy/` | — |

> 「待核实」的行请以该 agent 的官方文档为准，发现不对欢迎提 Issue 或 PR。


## 配置 AppCode（首次使用，一次性）

Skill 首次被触发时会引导你完成配置，无需提前操作。想手动提前配置也可以：

1. 到 [fpzwcx.com](https://fpzwcx.com/apiv1/register.html) 注册账号，获取你的 **AppCode**（计费密钥，请妥善保管）
2. 执行（`<技能目录>` 换成 `tcfpcy` 实际所在的目录）：

   ```bash
   node <技能目录>/scripts/tcfpcy.mjs config --save 你的AppCode
   ```

3. 完成。`config` 可查看配置状态；填错了用同一命令覆盖更新，`config --clear` 可清除。

AppCode 只保存在你本机的 `~/.fpzwcx/appcode`。如果 AI 运行在写不了 home 目录的沙箱里，改为在客户端设置环境变量 `FPZWCX_APP_CODE`，或每次查验时加参数 `--app-code 你的AppCode`。



## 只连接 MCP（不装技能）

如果你用的 AI 不支持安装技能、但支持 MCP（各类智能体平台、对话助手等），直接连接发票查验 MCP 服务即可，各平台配置见 [MCP 集成指南](https://fpzwcx.com/apiv1/mcpGuide)。

技能里的特殊票种（全国通用定额 / 浙江通用电子 / 江苏车辆通行费 / 云南区块链）也走这条通道，配置方法见 [references/mcp-setup.md](references/mcp-setup.md)。

## 仓库结构

```
tcfpcy-skill/
├── SKILL.md                   # 技能定义（frontmatter + 查验流程），放在仓库根目录
├── references/                # 票种、错误码、字段说明、MCP 配置
│   ├── invoice-types.md
│   ├── error-codes.md
│   ├── response-fields.md
│   └── mcp-setup.md
├── scripts/tcfpcy.mjs         # 零依赖 CLI，直连查验 API
├── LICENSE
└── README.md
```

## 常见问题

**提示 AppCode 校验失败（1003）？**
核对 AppCode 是否复制完整，到 [fpzwcx.com](https://fpzwcx.com/apiv1/register.html) 重新获取，再用 `config --save` 覆盖更新。

**查验次数不足（1004）？**
AppCode 账户剩余次数不足，请到 fpzwcx.com 充值。

**查无此票（3002）？**
核对发票号码与开票日期是否与票面一致；增值税发票可查最近 5 年内开具的，财政票据为 1 年内。同一张票每日最多查验 5 次。

**提示找不到 `scripts/tcfpcy.mjs`？**
命令里的路径相对于技能目录（SKILL.md 所在目录），不是当前工作目录。让 AI 用技能目录的实际路径执行，例如 `node ~/.claude/skills/tcfpcy/scripts/tcfpcy.mjs config`。

**截图和导出的表格在哪？**
在 AI 执行命令时的工作目录（通常是你的工作区根目录），文件名如 `发票<号码>_查验截图.jpg`、`发票查验结果_YYYYMMDD.csv`。

**`config --save` 报错写不进本机？**
AI 可能运行在不允许写 home 目录的沙箱里。在客户端设置环境变量 `FPZWCX_APP_CODE`，或每次查验时加 `--app-code 你的AppCode`。

**每次执行 `node` 都要确认？**
技能不预置工具白名单。嫌频繁可以在客户端的权限设置里放行 `node` 命令。

**隐私说明**：查验仅提交票面要素（号码/日期/金额/校验码等），加密传输；skill 与本仓库不收集、不存储任何用户数据，AppCode 只保存在你本机。

## 其他

**English**: An open-source Agent Skill that lets any AI coding agent (Claude Code, Cursor, Codex, WorkBuddy, OpenCode, …) verify Chinese invoices (fapiao) against tax-authority data in real time — VAT invoices, fully-digitalized e-invoices, financial receipts, train tickets — with PDF/OFD parsing, image OCR, verification screenshots and CSV/Excel export. Requires Node.js 18+ and an AppCode from fpzwcx.com (free trial quota included); you pay only for successful checks.

基于 [fpzwcx.com](https://fpzwcx.com) 发票查验服务，实时对接税务数据，支持：

- ✅ **增值税发票**：专票、普票、电子票、卷票、机动车、二手车（01/02/03/04/08/10/11/14/15）
- ✅ **数电发票**：数电专票/普票、数电通行费、航空运输电子客票行程单、铁路电子客票（09/31/32/61/72/83）
- ✅ **财政票据**：财政电子票据、医疗收费票据、非税收入票据（含河南/江苏/湖南简化查验）
- ✅ **文件验真**：PDF/OFD 电子发票自动解析（≤1MB）、图片 OCR 识别（≤4MB），解析+验真一步完成
- ✅ **特殊票种**：全国通用定额发票、浙江通用电子发票、江苏车辆通行费、云南区块链发票
- ✅ **状态核验**：正常 / 作废 / 红冲（部分红冲/全额冲红）实时同步，杜绝假票、废票、红冲票报销
- 📸 **税局查验截图**：返回官方查验结果原始截图，报销留存、审计追溯一步到位
- 📊 **结果导出**：查验结果一键导出 CSV/Excel 表格，批量报销汇总不用手抄
- 📄 **发票原件下载**：官方版式文件（PDF/OFD/XML），可直接入账归档


## 相关链接

- [fpzwcx.com 官网](https://fpzwcx.com)
- [增值税发票查验 API 文档](https://fpzwcx.com/apiv1/zzs/main.html)
- [财政票据查验 API 文档](https://fpzwcx.com/apiv1/cz/main.html)
- [MCP 集成指南](https://fpzwcx.com/apiv1/mcpGuide)

