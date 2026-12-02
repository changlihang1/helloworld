# Hello World —— 我的第一个 AI 开发的网站

一个用 Node.js 写的极简网站，浏览器打开显示「Hello World！我是常立杭，我的第一个 AI 开发的网站」，并实时显示服务器时间。

## 项目结构

```
helloworld-clh/
├── index.html      # 页面（含样式与前端逻辑）
├── server.js       # 本地运行的 Node.js 服务器
├── api/time.js     # Vercel Serverless 接口，返回服务器时间
├── package.json    # 项目配置
└── README.md
```

## 本地运行

```bash
node server.js
```

浏览器打开 http://localhost:3000 即可看到页面。

## 部署到 Vercel

Vercel 会自动识别：
- 根目录的 `index.html` 作为静态页面
- `api/time.js` 自动成为 `/api/time` 接口

无需额外配置，导入仓库后直接 Deploy 即可。

## 技术说明

- 只用 Node 内置模块，无第三方依赖，无需 `npm install`
- 服务器时间由 `/api/time` 接口返回，前端每秒刷新一次
- 接口异常时自动降级为浏览器本地时间，页面不会空白
