# 发票类型与必填参数对照表

## 增值税发票类型（check_vat_invoice）

| 类型代码 | 名称 | 必填参数 |
|---|---|---|
| 01 | 增值税专用发票 | fpdm, fphm, kprq, bhsje |
| 02 | 货物运输业增值税专用发票 | fpdm, fphm, kprq, bhsje |
| 03 | 机动车销售统一发票 | fpdm, fphm, kprq, bhsje |
| 04 | 增值税普通发票 | fpdm, fphm, kprq, jym |
| 08 | 增值税电子专用发票 | fpdm, fphm, kprq, bhsje |
| 09 | 数电发票 | fphm, kprq, jshj |
| 10 | 增值税电子普通发票 | fpdm, fphm, kprq, jym |
| 11 | 增值税普通发票（卷票） | fpdm, fphm, kprq, jym |
| 14 | 增值税电子普通发票（通行费） | fpdm, fphm, kprq, jym |
| 15 | 二手车销售统一发票 | fpdm, fphm, kprq, bhsje |
| 31 | 数电票（增值税专用发票） | fphm, kprq, jshj |
| 32 | 数电票（普通发票） | fphm, kprq, jshj |
| 61 | 航空运输电子客票行程单 | fphm, kprq, jshj |
| 72 | 数电票（通行费发票） | fphm, kprq, jshj |
| 83 | 铁路电子客票 | fphm, kprq, jshj |

参数说明：fpdm=发票代码，fphm=发票号码，kprq=开票日期（YYYYMMDD），bhsje=不含税金额，jshj=价税合计，jym=校验码后6位。

## 特殊票种（专用工具）

| 类别 | 工具 | 必填参数 |
|---|---|---|
| 全国通用定额发票 | `check_ty_invoice` | fpdm, fphm |
| 浙江省通用电子发票（含宁波） | `check_zj_ty_invoice` | fpdm, fphm, kprq, jshj, xfsbh（销方识别号） |
| 江苏省车辆通行费通用发票 | `check_jstxf_invoice` | fpdm, fphm, gmfmc（购方名称） |
| 云南省通用电子发票（区块链） | `check_ynqkl_invoice` | fpdm, fphm, jym（后5位）, xfsbh（销方税号） |

## 财政票据（check_financial_receipt）

必填参数：fpdm, fphm, kprq, je, jym

支持的票据：全国财政电子票据、资金往来结算票据、医疗收费电子票据、工会经费收入票据、社会保险基金票据、社会团体会费票据、公益事业捐赠票据、非税收入票据等。

**省份简化规则**：
- 河南省：支持仅传 fpdm, fphm, jym, jkr（交款人）
- 江苏省、湖南省：支持仅传 fpdm, fphm, jym

## 发票代码识别规则（detect_invoice_type 的判定逻辑）

- **数电票**：发票号码为 20 位纯数字
  - 第 5 位 `9` → 铁路电子客票（83）
  - 第 5 位 `8` → 航空运输电子客票行程单（61）
  - 第 5-6 位 `79` → 数电通行费（72）
  - 其他 → 数电发票（09）
- **财政票据**：发票代码为 8 位数字，前两位为省级财政部门代码（11=北京、31=上海、33=浙江、44=广东、00=财政部 等）
- **12 位发票代码**（第 1 位为 0 时看第 11-12 位）：`11`→电子普票、`12`→通行费电子普票、`04/05`→普票、`06/07`→卷票、`13`→电子专票、`17`→二手车；第 1 位非 0 且第 8 位为 `2` → 机动车发票
- **10 位发票代码**：第 8 位 `1/5`→专票，`6/3`→普票，`7/2`→货运专票
- **特殊前缀**：`144`→广东电子发票；`111`→北京区块链（暂不支持）；`153`→云南区块链；`132`→江苏通行费电子发票；`1330/2330/3330/5330` 开头→浙江通用电子发票；其他 1 开头 12 位→全国通用定额/电子发票

识别不了时可调用 `detect_invoice_type` 工具（传 fphm 必填、fpdm 可选），其返回值包含 `suggestedTool` 和 `requiredParams`，直接按返回值继续即可。
