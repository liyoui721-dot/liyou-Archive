# Yiwen Lab 作品集

源码对应 Yiwen Lab 预览第 50 版，包含项目详情、Motion Lab 演示和联系表单。

## 本地运行

```sh
bun install --frozen-lockfile
bun run dev
```

生产构建使用 `bun run build`，生成的静态文件在 `dist/`。

## GitHub 和 Vercel 交接

Vercel 导入本仓库时选择 Vite，项目根目录为仓库根目录。安装命令使用 `bun install --frozen-lockfile`，构建命令使用 `bun run build`，输出目录为 `dist`。作品集无需配置环境变量。联系表单会打开访客的邮箱客户端，由访客确认发送。

可先用 `portfolio-v50` 分支预览，确认后再合并到生产分支。
