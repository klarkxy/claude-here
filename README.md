# Claude Here

Add an **"Open Claude Here"** entry to the Windows Explorer right-click menu for [Claude Code CLI](https://docs.claude.com/en/docs/claude-code).

[中文文档](README.zh.md)

![Windows 10/11](https://img.shields.io/badge/Windows-10%2F11-blue) ![Node 18+](https://img.shields.io/badge/Node-%E2%89%A518-green) ![No admin](https://img.shields.io/badge/HKCU-no%20admin%20needed-brightgreen) ![Zero deps](https://img.shields.io/badge/deps-0-success)

![Context menu with "Open Claude Here" entry, launching Claude Code in the selected folder](asset/screenshot.png)

## Features

- Adds a context-menu entry on both **folder backgrounds** and **folder items** in Windows Explorer.
- Writes only to per-user registry (`HKCU`) — **no administrator privileges required**, clean `uninstall`.
- Auto-detects Windows locale (`Open Claude Here` / `用 Claude Code 打开`), with `--lang` and `CLAUDE_HERE_LANG` overrides.
- Zero runtime dependencies; works with Windows Terminal, PowerShell 7, or `cmd.exe`.

## Requirements

- Windows 10 or 11
- Node.js `>= 18`
- [Claude Code CLI](https://docs.claude.com/en/docs/claude-code) on `PATH` (`where claude`)

## Install & Uninstall

```powershell
# Install (no admin required)
npx -y claude-here install

# Override menu label language
npx -y claude-here install --lang=en
npx -y claude-here install --lang=zh

# Uninstall cleanly
npx claude-here uninstall
```

> **Windows 11 note**: The entry appears under **Show more options** in the modern context menu.

## Development & Testing

```bash
git clone https://github.com/klarkxy/claude-here.git
cd claude-here
npm test               # Syntax & repo hygiene checks
npm run register       # node bin/claude-here.cjs install
npm run unregister     # node bin/claude-here.cjs uninstall
```

## License

See [LICENSE](LICENSE).
