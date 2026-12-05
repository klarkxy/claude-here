# Claude Here

在 Windows 资源管理器右键菜单中添加 **「用 Claude Code 打开」**，一键在当前目录启动 [Claude Code CLI](https://docs.claude.com/en/docs/claude-code)。

[English](README.md)

![Windows 10/11](https://img.shields.io/badge/Windows-10%2F11-blue) ![Node 18+](https://img.shields.io/badge/Node-%E2%89%A518-green) ![No admin](https://img.shields.io/badge/HKCU-no%20admin%20needed-brightgreen) ![Zero deps](https://img.shields.io/badge/deps-0-success)

![右键菜单中出现「用 Claude Code 打开」，在所选目录启动 Claude Code](asset/screenshot.png)

## 核心特性

- 同时支持在**文件夹内部空白处**与**文件夹图标**右键启动。
- 仅写入当前用户注册表（`HKCU`），**无需管理员权限**，支持完整卸载不留残余。
- 菜单文案自动跟随系统语言（英文 `Open Claude Here` / 中文 `用 Claude Code 打开`），支持 `--lang` 与 `CLAUDE_HERE_LANG` 覆盖。
- 零运行时依赖，自动适配 Windows Terminal、PowerShell 7 或 `cmd.exe`。

## 系统要求

- Windows 10 或 11
- Node.js `>= 18`
- 已安装 [Claude Code CLI](https://docs.claude.com/en/docs/claude-code) 且在 `PATH` 中可用（`where claude`）

## 安装与卸载

```powershell
# 安装（无需管理员权限）
npx -y claude-here install

# 手动指定菜单语言
npx -y claude-here install --lang=zh
npx -y claude-here install --lang=en

# 完整卸载
npx claude-here uninstall
```

> **Win11 说明**：该菜单项会位于现代右键菜单的**「显示更多选项」**中。

## 开发与测试

```bash
git clone https://github.com/klarkxy/claude-here.git
cd claude-here
npm test               # 语法与仓库卫生检查
npm run register       # node bin/claude-here.cjs install
npm run unregister     # node bin/claude-here.cjs uninstall
```

## License

见 [LICENSE](LICENSE)。
