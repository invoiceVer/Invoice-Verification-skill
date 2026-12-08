# 甜橙发票查验 · 通用 AI 技能（tcfpcy）

让任何支持 **Agent Skills** 的 AI 编程助手（WorkBuddy、Claude Code、Cursor、Codex、CodeBuddy、Gemini CLI、OpenCode 等）秒变"财务数字员工"：对话即可核验中国发票真伪。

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


## 安装

### 方式一：一条命令（推荐）

在终端里执行，按提示选择你用的 agent：

```bash
npx skills add invoiceVer/Invoice-Verification-skill
```

### 方式二：对你的 AI 说这段话

在任意支持技能的 agent 里新开一个工作区，把下面这段话原样发给它，它会自己下载、安装并开始工作：

```text
你需要在当前工作区安装并使用「甜橙发票查验」技能（tcfpcy）。它能实时核验中国发票真伪（增值税发票、数电票、财政票据、火车票/机票行程单，支持 PDF/OFD 文件与图片自动解析），并能保存税局查验截图、导出查验台账、下载发票原件。

1. 下载技能包：https://fpzwcx.com/apiv1/tcfpcy.zip（下载不了就告诉我，我手动下载后放进工作区）。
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

<!-- ### WorkBuddy 用户

在【专家·技能·连接器】里搜索「甜橙票查验」专家或「发票验真」技能安装，不需要手动放置目录。 -->

## 配置 AppCode（首次使用，一次性）

Skill 首次被触发时会引导你完成配置，无需提前操作。想手动提前配置也可以：

1. 到 [fpzwcx.com](https://fpzwcx.com/apiv1/register.html) 注册账号，获取你的 **AppCode**（计费密钥，请妥善保管）
2. 执行（`<技能目录>` 换成 `tcfpcy` 实际所在的目录）：

   ```bash
   node <技能目录>/scripts/tcfpcy.mjs config --save 你的AppCode
   ```

3. 完成。`config` 可查看配置状态；填错了用同一命令覆盖更新，`config --clear` 可清除。

AppCode 只保存在你本机的 `~/.fpzwcx/appcode`。如果 AI 运行在写不了 home 目录的沙箱里，改为在客户端设置环境变量 `FPZWCX_APP_CODE`，或每次查验时加参数 `--app-code 你的AppCode`。

## 使用示例

安装配置后，直接用自然语言对话：

```
> 帮我查验这张发票：号码 26362000000265202971，开票日期 2026-02-12，价税合计 4707.80

> 这张发票 PDF 是真的吗？[上传文件]

> 帮我验一下这张发票图片 [发送图片]

> 这张票能不能报销？

> 帮我查验这张发票，并把税局截图保存下来

> 把刚才查过的这几张发票汇总导出到 Excel
```

AI 会自动识别发票类型、收集必要参数（号码、日期、金额/校验码）、调用查验并给出完整票面信息与报销建议（是否作废/红冲）。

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

## 相关链接

- [fpzwcx.com 官网](https://fpzwcx.com)
<!-- - [计费说明](https://fpzwcx.com/apiv1/charging.html) -->
- [增值税发票查验 API 文档](https://fpzwcx.com/apiv1/zzs/main.html)
- [财政票据查验 API 文档](https://fpzwcx.com/apiv1/cz/main.html)
- [MCP 集成指南](https://fpzwcx.com/apiv1/mcpGuide)
<!-- - [WorkBuddy 开放平台 · 技能规范](https://open.workbuddy.cn/docs/skill) -->

<!-- ## License

[ISC](./LICENSE) -->
