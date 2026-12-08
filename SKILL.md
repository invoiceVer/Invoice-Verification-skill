---
name: tcfpcy
version: 1.3.2
author: 甜橙
display_name: 甜橙发票验真
display_name_en: Orange Invoice Verification
description: 发票真伪查验/查询（增值税发票、数电票/电子发票、财政票据、火车票/机票行程单等）。当用户要求查验发票、发票真伪查询、验票、核验发票真伪、发票报销验真、批量查验发票、查发票状态（作废/红冲）、识别发票类型、发票 OCR 识别、导出查验截图、整理发票或生成发票台账，或提供发票号码、PDF/OFD 文件、发票图片需要验证时使用。支持批量查验多张发票、获取税局查验截图并导出留存、导出发票查验数据台账（CSV/Excel 表格，含全部票面信息）、下载发票原件版式文件（PDF/OFD/XML）。技能自带零依赖脚本直连 fpzwcx.com 查验 API（Node.js 18+），也可通过 MCP 服务调用实时核验税务数据；首次使用会引导用户一次性配置 appCode。
description_zh: 批量查验发票，导出税局查验截图和全部发票信息，快速整理发票。增值税、数电票、财政、定额等全支持，PDF/OFD/图片自动解析验真，发票原件下载。
description_en: Verify Chinese invoices against tax-authority data in real time — VAT invoices, fully-digitized e-invoices, financial receipts, train tickets and flight itineraries. Auto-parses PDF/OFD files and images, saves tax-bureau verification screenshots, exports ledgers and downloads original invoice files.
examples_zh:
- "帮我查验这张发票，保存查验截图并导出查验台账表格。支持发票号码、PDF/OFD 文件或图片。"
- "批量查验这批发票，并导出查验台账表格和截图"
- "查验发票并保存税局查验截图并提供发票版式文件下载链接"
examples_en:
- "Verify this invoice for me — save the verification screenshot and export a ledger spreadsheet. Supports invoice number, PDF/OFD file, or image."
- "Batch verify these invoices and export a ledger spreadsheet with screenshots"
- "Verify invoices, save tax-bureau screenshots and offer original invoice file (PDF/OFD/XML) downloads"
license: ISC
compatibility: Node.js 18+（脚本直连，默认通道）；特殊票种与无 Node 环境需支持 MCP 的客户端；可访问 fpzwcx.com 的网络环境；用户自己的 fpzwcx AppCode
---

# 甜橙发票查验（tcfpcy）

通过 fpzwcx.com 发票查验服务核验中国发票真伪：增值税发票（专票/普票/电子票/数电票）、财政票据、火车票、航空行程单，支持 PDF/OFD 文件与图片 OCR 自动解析验真。

> **路径与目录约定**：下文命令里的 `scripts/tcfpcy.mjs` 和 `references/*.md` 都相对于**本技能目录**（本 SKILL.md 所在目录，通常名为 `tcfpcy/`）。不要假设当前工作目录就是技能目录，执行时用技能目录的实际路径，如 `node <技能目录>/scripts/tcfpcy.mjs config`。下文说的「当前目录」指执行命令时所在的工作目录（通常是用户的工作区），截图和导出的表格都写到这里，请保持在该目录下执行命令。

## 第一步：确认查验通道（脚本直连为默认）

**脚本直连（首选，开箱即用）**：技能自带 CLI 直连查验 API，无需任何 MCP/连接器配置：

```bash
node scripts/tcfpcy.mjs config          # 查看 AppCode 配置状态
```

- `configured: false` → 主动向用户说明并索取 AppCode（可直接引用这段话）：
  > 查验服务需要一个 AppCode（计费密钥，请勿公开分享）。请到 https://fpzwcx.com/apiv1/register.html 注册获取。AppCode 只保存在你本机（`~/.fpzwcx/appcode`），不会上传给任何人。

  用户给出后执行 `node scripts/tcfpcy.mjs config --save <AppCode>`，随后进入查验流程。填错了用同一命令覆盖更新；`config --clear` 可清除。
- `config --save` 报错写不进本机（如沙箱只允许写工作区）→ 让用户在客户端设置环境变量 `FPZWCX_APP_CODE`；仍不行则每次查验命令加 `--app-code <AppCode>`（不落盘）
- `configured: true` 或已设 `FPZWCX_APP_CODE` 环境变量 → 直接进入查验流程
- 当前环境运行不了 Node → 改用 MCP 通道

**MCP 通道（备用）**：当前客户端已连接 fpzwcx 发票查验 MCP 服务时可用：会话工具列表里会有以 `check_vat_invoice`、`check_financial_receipt`、`check_invoice_pdf`、`check_invoice_ocr`、`detect_invoice_type` 结尾的工具，不同客户端可能加前缀。**特殊票种（通用定额/浙江/江苏通行费/云南区块链）仅此通道支持**，会话里没有对应工具时如实告知用户该票种当前无法查验，不要用脚本通道硬套。尚未连接且确有需要（特殊票种，或环境无 Node）时，按 [references/mcp-setup.md](references/mcp-setup.md) 引导用户在当前客户端一次性配置。

## 查验流程

### 工具选择

| 用户提供的材料 | 脚本直连（首选） | MCP 工具（备用） |
|---|---|---|
| 增值税发票/数电票的结构化信息（号码、日期等） | `node scripts/tcfpcy.mjs check --fphm … --kprq …` | `check_vat_invoice` |
| 财政票据结构化信息（票据代码、校验码等） | `node scripts/tcfpcy.mjs receipt --fpdm … --fphm … --kprq … --je … --jym …` | `check_financial_receipt` |
| PDF/OFD 电子发票文件 | `node scripts/tcfpcy.mjs pdf --file <本地路径>` | `check_invoice_pdf` |
| 发票图片/扫描件（PNG/JPG） | `node scripts/tcfpcy.mjs ocr --file <本地路径>` | `check_invoice_ocr` |
| 有发票号码但不知道类型 | `node scripts/tcfpcy.mjs detect --fpdm … / --fphm …`（本地识别，零费用） | 先 `detect_invoice_type`，按返回的 suggestedTool 继续 |
| 特殊票种（见下方） | 暂不支持 | 对应专用工具 |

PDF/OCR 两个通道都会自动完成"解析票面要素 + 验真"全流程，调用后**不要**再调结构化查验工具。脚本通道参数口径与 MCP 完全一致（缺金额/校验码等要素时同样先向用户索要，不要猜测）。

特殊票种专用工具（仅 MCP）：`check_ty_invoice`（全国通用定额）、`check_zj_ty_invoice`（浙江通用电子）、`check_jstxf_invoice`（江苏车辆通行费）、`check_ynqkl_invoice`（云南区块链）。

### 必填参数速查

| 票种 | 必填参数 |
|---|---|
| 数电票（20位发票号码）、火车票、行程单、数电通行费 | fphm, kprq, jshj |
| 专票 / 机动车 / 二手车 / 电子专票 | fpdm, fphm, kprq, bhsje |
| 普票 / 电子普票 / 卷票 / 通行费 | fpdm, fphm, kprq, jym |
| 财政票据 | fpdm, fphm, kprq, je, jym |

- `kprq` 统一用 `YYYYMMDD` 格式（如 20250101）
- 参数不足时：**明确列出所缺字段**向用户索要，不要猜测或编造
- **缓存策略**：默认优先命中当日缓存（命中直接返回，未命中才实时查验税局并写入缓存）。同一发票税局每日仅可实时查验 5 次，不要无必要地强制实时。仅当用户明确要求"重新/实时/强制查验"时才强制实时（MCP 传 `fresh: true`，脚本通道加 `--fresh`）；收到 3003（超过当日查验次数）错误时告知用户次日再试
- 完整票型代码表与省份特殊规则见 [references/invoice-types.md](references/invoice-types.md)

### 文件查验

- MCP 通道：本地文件先读取并转为 Base64 后传 `base64` 参数；有公网 URL 则直接传 `url`
- 脚本通道：直接 `--file <本地路径>`（脚本自动编码 base64），公网地址用 `--url`
- 大小限制：PDF/OFD ≤ 1MB；图片 ≤ 4MB（PNG/JPG/JPEG）

### 查验截图（合规留存）

用户需要"税局截图 / 查验凭证 / 留存归档 / 审计证据"时，**在首次调用查验工具时直接附加全部截图参数以获得最佳效果**，不要查完再补查一次（避免重复计费）：

**脚本直连通道**：所有查验子命令（`check` / `receipt` / `pdf` / `ocr`）均可加 `--screenshot`，税局截图自动保存到当前目录（`发票<号码>_查验截图.jpg`，清单票另有 `_清单` 后缀），返回值 `data._screenshots` 即已保存的本地路径，把路径告知用户即可，无需再下载。

增值税发票（`check_vat_invoice`）附加：

```json
{ "withScreenshot": true, "withQdScreenshot": true, "fullScreen": true, "sDPR": 2 }
```

财政票据（`check_financial_receipt`）附加：

```json
{ "withScreenshot": true, "fullScreen": true }
```

（财政票据接口不支持清单截图与清晰度参数）

返回的 `data.screenshotUrl` / `data.qdScreenshotUrl` 是图片下载地址（服务端已把 Base64 转存为文件）。收到后：

1. **先询问用户**想要的文件名/命名规则（可建议按 `购方名称_价税合计`、`发票号码` 组合命名），再用 curl 下载保存；未指定用默认 `发票<号码>_查验截图.jpg`，清单截图加 `_清单` 后缀
2. 把保存路径告诉用户
3. 截图链接 **24 小时内有效**，必须及时下载

### 发票原件下载（版式文件）

`check_vat_invoice` 查验结果自带官方版式文件地址，无需额外参数：

- `data.pdfUrl` / `ofdUrl` / `xmlUrl` / `qrCodeUrl`（官方地址，含数字签名，可直接入账归档；为空表示不存在）
- 同时极速同步数电票红冲状态
- 用户需要"下载发票原件 / 版式文件 / OFD/PDF 文件 / XML 数据"时，把路径告知用户（可尝试使用 curl 下载保存到用户目录，需要正常的chrome请求头，也有部分城市会出现412错误）

### 导出查验结果到表格

用户要求把查验结果导出到 Excel / 表格（尤其是多张发票汇总）时：

- 数据已在对话上下文中，**无需再调接口**
- 默认生成 CSV（UTF-8 编码并写入 BOM 头，Excel 双击打开不乱码）；用户明确要 `.xlsx` 时再用环境可用工具（如 python openpyxl）生成
- 文件名与路径：**先询问用户**想要的命名（可建议 `购方名称_价税合计`、`项目名_报销批次` 这类组合）；用户指定优先，未指定再用当前目录 `发票查验结果_YYYYMMDD.csv`
- 每张发票一行，列名与列序固定如下（括号内为接口字段名，用户无特殊要求时全量导出；财政票据无购销方/货物明细字段，对应列留空）：

  | 列名 | 来源 |
  |---|---|
  | 文件名 | 查验来源：本地文件名/路径或 URL，无则填发票号码 |
  | 状态 | 查验成功 / 查验失败 |
  | 失败原因 | message（仅失败时填） |
  | 发票类型名称 | fplxmc |
  | 发票代码 | fpdm |
  | 发票号码 | fphm |
  | 开票日期 | kprq |
  | 发票状态 | fpzt 映射：0 正常、2 已作废、3 红冲发票、7 部分冲红、8 全额冲红 |
  | 税额合计 | sehj |
  | 金额合计 | jehj |
  | 价税合计 | jshj |
  | 货物数量总计 | hwxx 各行 sl 求和 |
  | 货物数量总行数 | hwxx 明细行数 |
  | 查验时间 | cysj |
  | 发票校验码 | jym |
  | 发票机器码 | jqm |
  | 发票类型代码 | fplx |
  | 购方名称 / 购方税号 / 购方地址电话 / 购方银行账号 | gfmc / gfsbh / gfdzdh / gfyhzh |
  | 销方名称 / 销方税号 / 销方地址电话 / 销方银行账号 | xfmc / xfsbh / xfdzdh / xfyhzh |
  | 销货清单票标志 | qdbz：Y=是，N=否 |
  | 备注 | bz |
  | 税局查验次数 | cycs |
  | 货物名称 / 货物规格型号 / 货物单位 / 货物数量 / 货物单价 / 货物金额 / 货物税率 / 货物税额 / 货物编码 | hwxx[0] 的 hwmc / ggxh / dw / sl / dj / je / slv / se / spbm（取首行明细） |
  | 所有货物信息(前100) | hwxx 前 100 行序列化为 JSON 串（行数过多整列会写不进 Excel，故截取前 100 行） |
  | 版式文件下载地址 | qrCodeUrl |
  | 截图文件 | 已下载保存的截图本地路径（如有） |

- 字段值含逗号、换行或引号时按 CSV 规则用双引号包裹转义，避免串列
- 数据格式（防止 Excel 显示问题，必须遵守）：
  - **长数字列一律文本化**：文件名、发票号码、发票代码、发票校验码、发票机器码、购销方税号、货物编码等，CSV 中写成 `="值"` 公式形式（如 `="26362000000265202971"`）——裸写 20 位发票号会被 Excel 转成科学计数法且只保留 15 位有效数字，**文件名列填发票号码时同样处理**
  - **日期时间列保持原样裸写**（开票日期、查验时间等）：Excel 会自动识别为日期类型，筛选时可按年/月层级分组——**不要**文本化，否则无法日期筛选；列宽不足显示 `####` 时拉宽即可，不影响值与筛选
  - 含双引号的值（如"所有货物信息"的 JSON 串）：用标准 CSV 转义（值内 `"` 写成 `""` 并整体加引号），**不要**用 `="值"` 形式（公式内引号转义易出错）
  - 仅金额/税额/数量列（金额合计、税额合计、价税合计、货物单价/金额/税额、货物数量）保持**数值**：不加引号、不加千分位，便于 Excel 直接求和
  - 生成 `.xlsx` 时：长数字列仍**必须**设为文本格式（数值类型本身丢精度，与列宽无关）；日期时间列保持日期类型并显式设置列宽 ≥ 20（避免 `####`）；金额列保持数值

### 结果展示规范

- **查验成功**：向用户展示全部票面信息（发票状态、购销双方、金额税额、商品明细等），不要只给摘要
- **货物明细 (hwxx) 分档展示**：不超过 10 条全部展示；超过 10 条只展示前 10 条，并明确告知用户"共 N 条明细，当前展示前 10 条"，完整明细可应要求继续展示或随表格导出
- **qrCodeUrl 必须提示**：结果含 `qrCodeUrl` 时，必须明确告知用户该链接为发票官方版式文件预览地址，可直接打开查看或下载发票原件（PDF/OFD/XML）；不要只把它当普通字段埋在结果里
- 发票状态判断（`fpzt`）：`0` 正常可报销；`2` 已作废；`3` 红冲发票、`7` 部分冲红、`8` 全额冲红。状态异常时按具体值告知用户，不要笼统归为"已红冲"；`2/3/7/8` 均不可报销，需明确提醒
- **红字发票信息（`hzfpxx`）必展示**：`fpzt` 为 3/7/8 且返回 `hzfpxx` 数组时，逐条向用户展示关键信息，便于追溯对应的红字发票——红字发票号码（`HZ_FPHM`）、红字开票日期（`HZ_KPRQ`）、红字冲销金额/税额（`Hzcxje`/`Hzcxse`）、冲销原因（`ChyyDm`：01=开票有误、02=销货退回、03=服务终止、04=销售折让）、确认单编号（`Hzfpxxqrdbh`，如有）。部分冲红（7）时同时说明冲销金额与原票金额的关系；不要只报"已红冲"了事。财政票据冲红（`ch=true`）同理展示冲红日期（`chrq`）与冲红原因（`chyy`）。字段说明见 [references/response-fields.md](references/response-fields.md)
- 字段含义见 [references/response-fields.md](references/response-fields.md)
- 失败时按 `code` 查 [references/error-codes.md](references/error-codes.md) 给出针对性处理建议。常见：
  - `1003` AppCode 校验失败 → 脚本通道：请用户到 https://fpzwcx.com/apiv1/register.html 核对或重新获取 AppCode，用 `config --save <新AppCode>` 覆盖旧值（设了 `FPZWCX_APP_CODE` 环境变量时先检查该变量是否过期）；MCP 通道：到客户端的 MCP 配置里更新 AppCode 后重试
  - `1004` 次数不足 → 提醒充值(https://fpzwcx.com/admin/purchase)
  - `3001` 入参与税务数据不一致 → 核对用户提供的票面信息
  - `3002` 查无此票 → 提示核对票号/日期，警惕假票

## 参考文件

- [references/invoice-types.md](references/invoice-types.md) — 全部发票类型代码、各类型必填参数、发票代码识别规则、财政票据省份特例
- [references/error-codes.md](references/error-codes.md) — 完整错误码表、查验范围限制（增值税票 5 年内 / 财政票据 1 年内 / 每票每日 5 次）
- [references/response-fields.md](references/response-fields.md) — 增值税发票与财政票据查验结果的全部字段说明
- [references/mcp-setup.md](references/mcp-setup.md) — MCP 备用通道的一次性配置（服务地址、鉴权方式、各客户端入口）
