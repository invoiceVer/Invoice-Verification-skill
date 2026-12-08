# 查验结果字段说明

查验接口返回统一的 JSON 结构（success / code / data / requestId / message），data 内字段按票种不同见以下两部分。

---

# 第一部分：增值税发票返回字段

# 增值税发票查验返回字段说明

## 通用返回字段

| 字段名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 查验状态，true=成功，false=失败 |
| code | Number | 业务状态码，0=成功，其他值表示失败 |
| data | Object | 发票详细信息 |
| requestId | String | 唯一请求ID，用于问题追踪 |
| message | String | 错误信息描述（仅失败时返回） |

## 发票基本信息 (data)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| fpdm | String | 发票代码 |
| fphm | String | 发票号码 |
| kprq | String | 开票日期 |
| fplx | String | 发票类型代码 (01/04/08/10/11/14/15/31/32/61/72/83) |
| fplxmc | String | 发票类型名称 |
| cysj | String | 查验时间 |
| cycs | Number | 查验次数 |
| fpzt | Number | **发票状态**: 0=正常, 2=作废, 3=红冲, 7=部分红冲, 8=全额冲红 |
| dkbz | Number | 代开标志: 0=委托代开, 1=自开, 2=代开, 3=代办退税 |
| jym | String | 校验码 |
| jqm | String | 机器编码 |
| jehj | String | 金额合计 |
| sehj | String | 税额合计 |
| jshj | String | 价税合计 |
| tspzlx | String | 特殊票种类型代码 (见特殊票种代码表) |
| bz | String | 备注 |

## 销方信息 (Seller Information)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| xfmc | String | 销方名称 |
| xfsbh | String | 销方税号/纳税人识别号 |
| xfdzdh | String | 销方地址电话 |
| xfyhzh | String | 销方银行账号 |

## 购方信息 (Buyer Information)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| gfmc | String | 购方名称 |
| gfsbh | String | 购方税号/纳税人识别号 |
| gfdzdh | String | 购方地址电话 |
| gfyhzh | String | 购方银行账号 |

## 货物/服务明细 (hwxx - Line Items)

数组，每个元素包含：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| hwmc | String | 商品/货物名称 |
| ggxh | String | 规格型号 |
| dw | String | 单位 |
| sl | String | 数量 |
| dj | String | 单价 |
| je | String | 金额 |
| slv | String | 税率 |
| se | String | 税额 |
| spbm | String | 商品编码 |
| zsse | String | 展示税额 (如 ***) |
| zsslv | String | 展示税率 (如 免税、不征税) |

## 版式文件 (Document Files)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| ofdUrl | String | 官方OFD版式文件下载地址 (为空表示不存在) |
| pdfUrl | String | 官方PDF版式文件下载地址 (为空表示不存在) |
| xmlUrl | String | 官方XML结构化数据文件下载地址 (为空表示不存在) |
| qrCodeUrl | String | 官方 OFD、PDF、XML 版式文件预览地址 (为空表示不存在) |
| kpr | String | 开票人 |
| qdbz | String | 清单标志: Y=有清单, N=无清单 |

## 红字发票信息 (hzfpxx - Red Invoice Info)

数组（当发票被红冲时返回），每个元素包含：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| HZ_YWSJ | String | 红字业务时间 |
| HZ_KPRQ | String | 红字开票日期 |
| HZ_FPHM | String | 红字发票号码 |
| HZ_FPDM | String | 红字发票代码 |
| FPZT_DM | Number | 发票状态代码: 0=正常, 2=作废, 3=红冲, 7=部分红冲, 8=全额冲红 |
| KPYF | String | 红字开票月份 |
| Hzfpxxqrdbh | String | 红字发票信息确认单编号 |
| Lzfphm | String | 蓝字发票号码 |
| Hzcxje | String | 红字冲销金额 |
| Hzcxse | String | 红字冲销税额 |
| ChyyDm | String | 蓝字冲销原因代码: 01=开票有误, 02=销货退回, 03=服务终止, 04=销售折让 |

## 清单信息 (qdh - 当qdbz=Y时返回)

数组，每个元素包含：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| hwmc | String | 清单行名称 |
| ggxh | String | 规格型号 |
| dw | String | 单位 |
| sl | String | 数量 |
| dj | String | 单价 |
| je | String | 金额 |
| slv | String | 税率 |
| se | String | 税额 |

---

## 机动车销售统一发票独有字段 (Type 03)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| xfdz | String | 销方地址 |
| xfdh | String | 销方电话 |
| xfyh | String | 销方开户银行 |
| xfzh | String | 销方账号 |
| gfsfz | String | 购方组织机构代码 |
| cllx | String | 车辆类型 |
| cpxh | String | 厂牌型号 |
| cd | String | 产地 |
| hgzh | String | 合格证号 |
| jkzmsh | String | 进口证明书号 |
| sjdh | String | 商检单号 |
| fdjh | String | 发动机号码 |
| cjh | String | 车辆识别代号/车架号码 |
| wspz | String | 完税凭证号码 |
| dw | String | 吨位 |
| xcrs | Number | 限乘人数 |
| zgswjg | String | 主管税务机关 |
| zgswjgdm | String | 主管税务机关代码 |
| sdFplx | String | 数电发票类型: 1=电子数电票, 2=纸质数电票 |

---

## 增值税普通发票(卷票)独有字段 (Type 11)

hwxx 数组中额外字段：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| bhsje | String | 不含税金额 |

---

## 通行费发票独有字段 (Type 14, 72)

hwxx 数组中字段：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| hwmc | String | 项目名称 (非商品名称) |
| cph | String | 车牌号 |
| lx | String | 类型 |
| txrqq | String | 通行日期起 |
| txrqz | String | 通行日期止 |

---

## 二手车销售统一发票独有字段 (Type 15)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| xfmc | String | 卖方单位/个人 |
| xfsbh | String | 卖方单位代码/身份证号码 |
| xfdzdh | String | 卖方单位/个人地址 卖方电话 |
| gfmc | String | 买方单位/个人 |
| gfsbh | String | 买方单位代码/身份证号码 |
| gfdzdh | String | 买方单位/个人地址 买方电话 |
| jshj | String | 车价合计 |
| cph | String | 车牌照号 |
| djzh | String | 登记证号 |
| cllx | String | 车辆类型 |
| cjh | String | 车架号 |
| cpxh | String | 厂牌型号 |
| zrdcgsmc | String | 转入地车辆管理所名称 |
| jypmdwmc | String | 经营、拍卖单位 |
| jypmdwsbh | String | 经营、拍卖单位纳税人识别号 |
| jypmdwdz | String | 经营、拍卖单位地址 |
| jypmdwdh | String | 经营、拍卖单位电话 |
| jypmdwyhzh | String | 经营、拍卖单位开户银行、账号 |
| escsc | String | 二手车市场 |
| escnsrsbh | String | 二手车纳税人识别号 |
| escdz | String | 二手车地址 |
| escdh | String | 二手车电话 |
| esckhyhzh | String | 二手车开户银行、账号 |
| sdFplx | String | 数电发票类型: 1=电子数电票, 2=纸质数电票 |

---

## 航空运输电子客票行程单独有字段 (Type 61)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| jehj | String | (空) |
| sehj | String | 税额合计 |
| jshj | String | 价税合计 |
| gfmc | String | 购买方名称 |
| gfsbh | String | 购买方纳税人识别号 |
| dzkphm | String | 电子客票号码 |
| xm | String | 姓名 |
| zjhm | String | 证件号码 |
| gngjbz | String | 国内国际标志 |
| gpdh | String | GP单号 |
| ryfjf | String | 燃油附加费 |
| mhfzjj | String | 民航发展基金 |
| qtsf | String | 其他税费 |
| pj | String | 票价 |
| bxf | String | 保险费 |
| xcdtkdw | String | 行程单填开单位 |
| xcdtkrq | String | 行程单填开日期 |
| xcdqz | String | 行程单签注 |
| zzssl | String | 增值税税率 |

hwxx 数组 (航段信息)：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| hdxh | String | 航段序号 |
| sfz | String | 始发站 |
| mdz | String | 目的站 |
| cyr | String | 承运人 |
| hbh | String | 航班号 |
| zwdj | String | 座位等级 |
| cyrq | String | 承运日期 |
| qfsj | String | 起飞时间 |
| kpjb | String | 客票等级 |

---

## 铁路电子客票独有字段 (Type 83)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| gfmc | String | 购买方名称 |
| gfsbh | String | 购买方统一社会信用代码 |
| xfmc | String | 销方名称 |
| xfsbh | String | 销方税号 |
| jshj | String | 价税合计 (83 语境为票价) |
| ywlx | String | 业务类型: 0=退, 1=售, 2=改 |
| xm | String | 姓名 |
| zjh | String | 证件号 |
| slv | String | 税率 |
| cfz | String | 出发站 |
| ddz | String | 到达站 |
| cc | String | 车次 |
| ccrq | String | 乘车日期 |
| cfsj | String | 出发时间 |
| xb | String | 席别 |
| cx | String | 车厢 |
| xw | String | 席位 |
| pz | String | 票种 |
| dzkph | String | 电子客票号 |
| kttz | String | 空调特征 |

---

## 特殊票种类型代码表 (tspzlx)

| 代码 | 名称 |
|------|------|
| 02 | 农产品收购 |
| 03 | 稀土矿产品发票 |
| 04 | 稀土产成品发票 |
| 05 | 石脑油 |
| 06 | 通行费可抵扣 |
| 07 | 通行费（不可抵扣） |
| 08 | 成品油发票 |
| 12 | 机动车 |
| 19 | 出口发票 |
| 28 | 金融商品转让 |
| 29 | 客运场站服务 |
| 76 | 报废产品收购 |
| 77 | 报废产品收购 |
| 81 | 成品油 |
| 82 | 稀土 |
| 83 | 建筑服务 |
| 84 | 货物运输服务 |
| 85 | 不动产销售 |
| 86 | 不动产经营租赁服务 |
| 87 | 代征车船税 |
| 88 | 通行费电子发票 |
| 89 | 旅客运输服务 |
| 90 | 医疗发票（门诊） |
| 91 | 医疗发票（住院） |
| 92 | 自产农产品销售 |
| 93 | 拖拉机按减征税 |
| 94 | 机动车 |
| 95 | 二手车 |
| 96 | 农产品收购 |
| 97 | 光伏收购 |
| 98 | 卷烟 |
| 空/null/"" | 不属于特殊发票类型 |

---

## 发票状态判断说明

### 正常有效发票
- `fpzt = 0`: 发票正常，可用于报销入账

### 已作废发票
- `fpzt = 2`: 发票已作废，不可用于报销

### 已红冲发票
- `fpzt = 3`: 发票已红冲
- `fpzt = 7`: 发票部分红冲
- `fpzt = 8`: 发票全额冲红

红冲发票原发票不再具备报销或入账效力。

---

## 新版查验扩展字段（默认通道）

查验默认使用新版通道（旧通道国家已下线）：除版式文件下载地址外，还会极速同步数电票红冲状态，并为以下特殊票种附加明细字段。

### 差额征税

| 字段名 | 类型 | 说明 |
|--------|------|------|
| kce | String | 扣除额 |

### 建筑服务 (JzfwfpmxList 数组)

| 字段名 | 说明 |
|--------|------|
| Je | 金额 |
| Jzfwfsd | 建筑服务发生地 |
| Jzxmmc | 建筑项目名称 |
| Se | 税额 |
| Sl1 | 税率 |
| Xh | 序号 |
| Xmmc | 项目名称 |

### 货物运输服务 (HwysfwdzfpmxbList 数组)

| 字段名 | 说明 |
|--------|------|
| Ddd | 到达地 |
| Qyd | 起运地 |
| Xh | 序号 |
| Ysgjph | 运输工具牌号 |
| Ysgjzl | 交通工具种类 |
| Yshwmc | 运输货物名称 |

### 不动产销售 / 不动产经营租赁服务 (BdcTdysfpList 数组)

| 字段名 | 说明 |
|--------|------|
| Bdcdz | 不动产地址 |
| Bdczldz | 不动产坐落地址 |
| Kdsbz | 跨地市标志: Y=是, N=否 |
| Kprq | 开票日期 |
| Xh | 序号 |
| Tdzzsxmbh | 土地增值税项目编号 (不动产销售) |
| Wqhtbabh | 网签合同备案编号 (不动产销售) |
| Cqzsbh | 产权证书编号 (不动产经营租赁) |
| Cqzsh | 产权证书号 (不动产经营租赁) |
| Zlqq | 租赁期起 (不动产经营租赁) |
| Zlqz | 租赁期止 (不动产经营租赁) |
| Zlqqz | 租赁期起止 (不动产经营租赁) |

### 旅客运输服务 (LkysfwTdysList 数组)

| 字段名 | 说明 |
|--------|------|
| Cfd | 出发地 |
| Chuxrq | 出行日期 |
| Cxr | 出行人 |
| CxrzjlxDm | 出行人证件类型代码 (201=身份证) |
| Ddd | 到达地 |
| Dengj | 等级 |
| Jtgjlx | 交通工具类型: 1飞机 2火车 3长途汽车 4公共交通 5出租车 6汽车 7船舶 9其他 |
| Sfzjhm | 有效身份证件号 |
| Xh | 序号 |

### 医疗服务 (住院: DzfpKpywTdysYlfwzyfpVO / 门诊: DzfpKpywTdysYlfwmzfpVO)

患者信息：hzxm 患者姓名、hzsfzjhm 患者证件号码、hzsfzjlxDm 证件类型代码、Xb 性别、xbDm 性别编码
医保信息：Yblx 医保类型、Ybbh 医保编号、Ybtcjjzf(Ybtcjjzfje) 医保统筹基金支付(金额)、Yljglx 医疗机构类型、Ylywlsh/Ywlsh 医疗/业务流水号
支付信息：Grxjzf(Grxjzfje) 个人现金支付、Grzf(Grzfje) 个人自付、Grzhzf(Grzhzfje) 个人账户支付、Qtzf(Qtzfje) 其他支付、Yjje 预缴金额、Bjje 补缴金额、Tfje 退费金额、skdw 收款单位、Jkr 交款人
住院专有：Zyh 住院号、Zykb 住院科别、Zysj 住院时间、zysjq/zysjz 住院时间起止、Mzh 门诊号、Jzrq1 就诊时间、YlfwzysfmxVO 费用明细分组（含分项 DysfmxVOList、小计 Xjje/Xjse、合计 Hjje/Hjse）

### 拖拉机和联合收割机 (TljhLhsgj)

| 字段名 | 说明 |
|--------|------|
| Dphgzbh | 底盘号 |
| Fdjhm | 发动机号码 |

---

# 第二部分：财政票据返回字段

# 财政票据查验返回字段说明

## 通用返回字段

| 字段名 | 类型 | 说明 |
|--------|------|------|
| success | Boolean | 查验状态，true=成功，false=失败 |
| code | Number | 业务状态码，0=成功，其他值表示失败 |
| data | Object | 票据详细信息 |
| requestId | String | 唯一请求ID，用于问题追踪 |
| message | String | 错误信息描述（仅失败时返回） |

## 票据基本信息 (data)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| fpdm | String | 发票代码/票据代码 |
| fphm | String | 发票号码/票据号码 |
| kprq | String | 开票日期 |
| jym | String | 校验码 |
| jehj | String | 金额合计 |
| cycs | Number | 查验次数 |
| cysj | String | 查验时间 |

## 票据状态标志

| 字段名 | 类型 | 说明 |
|--------|------|------|
| ch | Boolean | 冲红标志: true=已冲红, false=正常 |
| chrq | String | 冲红日期 |
| chsj | String | 冲红时间 |
| chyy | String | 冲红原因 |
| rz | Boolean | 入账标志: true=已入账, false=未入账 |
| dy | Boolean | 打印标志: true=已打印, false=未打印 |

## 票据基本信息

| 字段名 | 类型 | 说明 |
|--------|------|------|
| pjmc | String | 票据名称 |
| fhr | String | 复核人 |
| skr | String | 收款人 |
| jehjcn | String | 金额合计（中文大写） |
| skdw | String | 收款单位 |
| jkrnsrsbh | String | 缴款人纳税识别号 |
| jkr | String | 缴款人 |
| czbmyz | String | 财政部门印章 |
| czbmyzbh | String | 财政部门印章编号 |
| bz | String | 备注 |

## 版式文件信息 (fileInfo)

仅在获取明细信息时返回：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| fileType | String | 文件类型 (如 OFD, PDF) |
| fileUrl | String | 文件下载URL |

## 项目清单 (xmqd - Project List)

数组，每个元素包含：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| xmmc | String | 项目名称 |
| xmbh | String | 项目编号 |
| lx | String | 类型 |
| ggbz | String | 规格标准 |
| dw | String | 单位 |
| sl | String | 数量 |
| je | String | 金额 |
| zfje | String | 自付金额 |
| zfje_bl | String | 自付比例 |
| bz | String | 备注 |

## 项目明细 (xmmx - Project Details)

数组，每个元素包含：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| xmmc | String | 项目名称 |
| xmbh | String | 项目编号 |
| lx | String | 类型 |
| ggbz | String | 规格标准 |
| dw | String | 单位 |
| sl | String | 数量 |
| dj | String | 单价 (目前仅上海地区返回) |
| je | String | 金额 |
| slv | String | 税率 |
| se | String | 税额 |
| zfje | String | 自付金额 |
| zfje_bl | String | 自付比例 |
| zf | String | 自费 (目前仅上海地区返回) |
| flzf | String | 分类自负 (目前仅上海地区返回) |
| bz | String | 备注 |

## 其他信息 (qtxx - Other Info)

二维数组，每个元素包含：

| name (字段名) | mc (中文名称) | 说明 |
|---------------|---------------|------|
| jzrq | 就诊日期 | 就诊日期 |
| ybbh | 业务流水号 | 医保编号 |
| yblx | 医保类型 | 医保类型 |
| xb | 性别 | 性别 |
| yljglx | 医疗机构类型 | 医疗机构类型 |
| mzh | 门诊号 | 门诊号 |
| grzf | 个人自付 | 个人自付 |
| qtzf | 其他支付 | 其他支付 |
| qtzfmx | 其他支付明细 | 其他支付明细 |
| grzfe | 个人自费 | 个人自费 |
| grzhzf | 个人账户支付 | 个人账户支付 |
| grxjzfmx | 个人现金支付明细 | 个人现金支付明细 |
| grxjzf | 个人现金支付 | 个人现金支付 |
| ybtcjjzf | 医保统筹基金支付 | 医保统筹基金支付 |
| ybtcjjzfmx | 医保统筹基金支付明细 | 医保统筹基金支付明细 |
| djjzjjdf | 道交救助基金垫付 | 道交救助基金垫付 |
| djjzjjdfmx | 道交救助基金垫付明细 | 道交救助基金垫付明细 |
| zyh | 住院号 | 住院号 |
| zysj | 住院日期 | 住院日期 |
| cysj | 出院日期 | 出院日期 |
| yjje | 预缴金额 | 预缴金额/预付款 |
| bjje | 补缴金额 | 补缴金额 |
| tfje | 退费金额 | 退费金额 |
| grzl | 个人自理 | 个人自理 |
| blh | 病历号 | 病历号 |
| zykb | 住院科别 | 住院科别 |
| grzhye | 个人账户余额 | 个人账户余额 |
| zffs | 支付方式 | 支付方式 |
| dbbxzf | 大病保险支付 | 大病保险支付 |
| qtbxzf | 其他保险支付 | 其他保险支付 |
| yljzzf | 医疗救助支付 | 医疗救助支付 |
| fjjjzf | 附加基金支付 | 附加基金支付 |
| flzf | 分类自负 | 分类自负 |
| grzfu | 个人自负 | 个人自负 |
| ybdnzhye | 医保当年账户余额 | 医保当年账户余额 |
| yblnzhye | 医保历年账户余额 | 医保历年账户余额 |
| bz | 备注 | 备注 |

---

## 支持的票据类型

- 全国财政电子票据
- 资金往来结算票据
- 医疗收费电子票据
- 工会经费收入票据
- 社会保险基金票据
- 社会团体会费票据
- 公益事业捐赠票据
- 其他财政票据
- 非税收入票据

---

## 额外城市参数说明

部分城市支持简化参数：

### 河南省
支持参数：发票代码、发票号码、校验码、**交款人(jkr)**

### 江苏省、湖南省
支持参数：发票代码、发票号码、校验码

---

# 附：查验截图字段（withScreenshot 参数）

在 `check_vat_invoice` / `check_financial_receipt` / `check_invoice_pdf` / `check_invoice_ocr` 传入 `withScreenshot: true`（及清单票的 `withQdScreenshot: true`、全页 `fullScreen: true`、清晰度 `sDPR: 2`）后，`data` 中新增截图字段。

**注意**：MCP 服务已将原始 Base64 图片转存为文件，`data.screenshot` / `data.qd_screenshot`（Base64）被替换为以下可直接下载的字段：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| screenshotUrl | String | 税局查验结果截图（JPEG）下载地址，24 小时内有效 |
| qdScreenshotUrl | String | 清单内容截图（JPEG）下载地址，仅清单票且传入 withQdScreenshot 时返回，24 小时内有效 |

截图为税局官方查验页面的原始展示，适用于报销留存、审计追溯、风控留证等合规场景。原始 API 返回的 Base64 字段格式见[官网截图 API 文档](https://fpzwcx.com/apiv1/zzs/screenshot.html)。
