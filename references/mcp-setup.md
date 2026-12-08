# MCP 通道配置（备用通道）

脚本直连是默认通道，**通常不需要配置 MCP**。仅两种情况才引导用户完成本页的一次性配置：

- 特殊票种（全国通用定额 / 浙江通用电子发票 / 江苏车辆通行费 / 云南区块链发票）仅 MCP 通道支持
- 当前环境无法运行 Node.js 18+

## 服务信息（所有客户端通用）

| 项 | 值 |
|---|---|
| 服务地址 | `https://fpzwcx.com/mcp` |
| 鉴权（首选） | 请求头 `Authorization: Bearer <AppCode>` |
| 鉴权（只支持填 URL 的客户端） | `https://fpzwcx.com/mcp?appCode=<AppCode>` |
| AppCode 获取 | <https://fpzwcx.com/apiv1/register.html>（新用户有免费查验额度；查验成功才计费） |

## 通用配置片段

适用于使用 `mcpServers` JSON 配置的客户端。把 `<AppCode>` 替换为用户提供的值后，加入该客户端的 MCP 配置：

```json
{
  "mcpServers": {
    "fpzwcx": {
      "type": "http",
      "url": "https://fpzwcx.com/mcp",
      "headers": { "Authorization": "Bearer <AppCode>" }
    }
  }
}
```

## 各客户端配置入口

| 客户端 | 配置方式 |
|---|---|
| WorkBuddy | 【连接器 → 自定义连接器】里连接「甜橙发票查验」，在弹出的卡片中填写 AppCode（一次性配置） |
| 其他客户端 | 按官方《MCP 集成指南》里对应平台的片段配置（含 Claude Code、Codex、Cursor、OpenCode、VS Code 等）：<https://fpzwcx.com/apiv1/mcpGuide> |

## 引导流程

1. 向用户说明并索取 AppCode：
   > 查验服务需要一个 AppCode（计费密钥，请勿公开分享）。请到 https://fpzwcx.com/apiv1/register.html 注册获取。
2. 在**当前客户端**完成配置。需要用户手动操作的，按上表给出明确步骤；不确定该客户端的配置文件位置时指向官方指南，不要猜路径。
3. 配置后通常需要重启会话或重新连接才生效。生效后，工具列表里会出现 `check_vat_invoice` 等查验工具。
4. 返回 `1003`（AppCode 校验失败）时，更新配置中的 AppCode 后重试。

AppCode 只保存在用户本机的客户端配置里，不要写进项目文件、日志或代码仓库。
