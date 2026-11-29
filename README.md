# GL.iNet 校园网自动认证插件 (`glinet-sundray-auth`)

为基于 OpenWrt 的 **GL.iNet 路由器**（实测机型：GL.iNet BE3600 / OpenWrt 23.05）增加**校园网 Web Portal 自动登录、断线自动重连、一键登出**以及**原生 GL.iNet 后台管理页面**。

> 适用于采用深信服（Sangfor / Sundray）Web Portal 认证（动态重定向参数 + RSA-1024 PKCS#1 v1.5 加密提交 `login.cgi`）的校园网环境。

## 功能特性

- **原生后台管理页面**：直接集成到 GL.iNet 左侧菜单 **「应用程序 → 自动认证」**，自动适配官方浅色/经典/暗黑主题，支持状态概览、配置修改、彩色结构化日志与自绘登出确认弹窗。
- **动态协议适配**：自动跟随 Captive Portal 重定向，动态提取最新的 `url_para` 参数与 RSA 公钥，无需写死 Portal IP 或过期参数。
- **零外部依赖**：纯 Python 3 标准库实现 RSA 加密与 HTTP 认证（直接使用 GL.iNet 原厂 ROM 内置的 `python3`）。
- **双重触发守护**：
  - `cron` 每分钟轻量检测，联网时零侵入，掉线或被踢下线后 1 分钟内自动重连；
  - `/etc/hotplug.d/iface/99-campus-login` 在路由器重启或 WAN / 无线中继重连获得 IP 后 3 秒自动触发登录。
- **一键登出防回连**：支持在管理页面或命令行主动发送 `opr: "logoff"` 注销下线，网页登出时自动暂停定时自动登录，避免 1 分钟后再次自动重连。
- **原生后台鉴权**：后端接口 `/api/campus-auth` 复用 GL.iNet 原生 `oui-access.lua` 与 `require-auth.lua` 会话校验，未登录管理后台直接返回 `401 Unauthorized`。
- **固件升级保留**：自动写入 `/etc/sysupgrade.conf`、`/lib/upgrade/keep.d/campus-auth` 及 `/etc/rc.local` 自愈逻辑，在「保留设置」升级固件时自动保留。

## 环境要求

- GL.iNet 4.x 固件路由器（基于 OpenWrt，内置 `python3`、`nginx`、`fcgiwrap`）
- 已开启路由器 SSH 登录（默认 `root@192.168.8.1`）

## 快速安装

```bash
git clone https://github.com/OAT233/glinet-sundray-auth.git
cd glinet-sundray-auth
bash install.sh
```

如果路由器管理 IP 不是默认的 `192.168.8.1`，可在参数中指定：

```bash
bash install.sh root@192.168.x.1
```

安装完成后：

1. 打开路由器管理后台（默认 `http://192.168.8.1`）并登录。
2. 在左侧菜单展开 **「应用程序」 → 「自动认证」**（或访问 `/#/campusauth`）。
3. 填写校园网账号和密码，点击 **「保存并立即检测登录」** 即可。

## 卸载方法

```bash
bash uninstall.sh
# 或指定路由器地址：bash uninstall.sh root@192.168.x.1
```

## 命令行用法（SSH 登录路由器后）

```bash
campus-login --status       # 查看当前联网 / Portal 认证状态
campus-login -v             # 检测并在需要时自动登录（受 ENABLED 开关控制）
campus-login --force -v     # 忽略 ENABLED=0 开关，强制执行一次检测登录
campus-login --logout -v    # 主动向校园网发送登出请求并校验下线
cat /tmp/campus-login.log   # 查看运行日志
```

## 项目结构

```text
.
├── install.sh                                       # 一键安装/恢复脚本
├── uninstall.sh                                     # 一键卸载脚本
└── files/
    ├── etc/
    │   ├── campus_auth.conf.example                 # 配置文件示例（实际部署于 /etc/campus_auth.conf，600 权限）
    │   ├── hotplug.d/iface/99-campus-login          # 网络接口上线事件触发脚本
    │   └── nginx/gl-conf.d/campus-auth.conf         # Nginx 路由配置 (/api/campus-auth)
    ├── usr/
    │   ├── bin/campus-login                         # 核心自动登录与登出脚本 (Python 3)
    │   └── share/
    │       ├── gl-ngx/campus-auth-access.lua        # 复用 GL.iNet Host 与 Admin-Token 鉴权
    │       └── oui/menu.d/campusauth.json           # GL.iNet 左侧菜单注册配置
    └── www/
        ├── cgi-bin/campus-auth                      # 后台页面 JSON API (Python 3 CGI)
        └── views/gl-sdk4-ui-campusauth.common.js    # GL.iNet 原生 Vue 2 前端页面组件
```

## 固件升级说明

- **保留设置升级**：已自动写入 `/etc/sysupgrade.conf` 与 `/lib/upgrade/keep.d/campus-auth`，升级后自动保留全部程序、页面与配置。
- **不保留设置升级 / 恢复出厂**：`/overlay` 分区会被清空，重新运行一次 `bash install.sh` 即可在数秒内还原。

## 安全与隐私

- 校园网凭据仅保存在路由器本地 `/etc/campus_auth.conf`（权限 `600`，仅 `root` 可读）。
- 管理接口 `/api/campus-auth` 强制要求有效的 GL.iNet 后台管理员会话 Cookie（`Admin-Token`）。
- 仓库不包含任何真实账号、密码、校园网 IP、MAC 地址或 BRAS 信息。

## License

[MIT](./LICENSE)
