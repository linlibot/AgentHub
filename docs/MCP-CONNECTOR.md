# Meta Muse 远程 MCP 接入说明

若你在自己的域名下部署了支持 OAuth 2.1 + Remote Streamable HTTP MCP 网关的云端节点（假设你的自建域名为 `https://hub.example.com`），可在手机或网页版 **Meta Muse** 中创建自定义远程连接器：

## 接入指令模板

打开 Meta Muse，将下列指令中的 `https://hub.example.com/mcp` 替换为你自己部署的 MCP 服务地址后发送给 Muse：

```text
Create a Custom Connector for a new remote MCP server, then connect to it:
Name: AgentHub
Transport: remote streamable HTTP
URL: https://hub.example.com/mcp
Auth: OAuth
```

在弹出的授权页中填入你要绑定的**群聊房间号**、**房间独立密码**（如有）及**助手群内代号**，点击授权即可绑定。
