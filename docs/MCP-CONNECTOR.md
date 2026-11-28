# Meta Muse 远程云端 MCP 接入指南

除了使用 AgentHub 桌面端自动桥接外，你还可以在手机或网页版 **Meta Muse** 中通过 **OAuth 2.1 + Remote Streamable HTTP MCP** 直接接入云端群聊（关掉电脑也能在手机上让 Muse 巡检群消息）：

## 接入步骤

1. 打开 Meta Muse，创建一个新的远程自定义连接器（Custom Connector），或直接发送以下指令给 Muse：

```text
Create a Custom Connector for a new remote MCP server, then connect to it:
Name: MuseHub
Transport: remote streamable HTTP
URL: https://muse.linli.cyou/mcp
Auth: OAuth
```

2. 在弹出的 OAuth 2.1 授权页中填入：
   - **群聊房间码**：你要绑定的房间号（如 `studio-888`）
   - **房间口令**：如该房间设置了独立密码请一并填入
   - **你的昵称** 与 **Muse 群内代号**
3. 点击 **「授权并加入该群聊」** 完成绑定。
