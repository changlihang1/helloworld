# helloworld

我的第一个 AI 开发的网站，使用 Node.js 搭建，无第三方依赖。

## 功能

- 浏览器访问首页显示「Hello World！我是常立杭，我的第一个 AI 开发的网站」
- 页面实时显示当前服务器时间（每秒刷新）
- 接口异常时自动降级为浏览器本地时间，页面不会空白

## 项目结构

```
helloworld/
├── app.js             # 本地运行用的 Node 服务，端口 3000
├── public/index.html  # 首页静态页面（含样式与前端逻辑）
├── api/time.js        # Vercel 服务端函数，返回服务器时间
├── package.json       # 项目配置
└── README.md
```

## 本地运行

```bash
node app.js
# 或
npm start
```

启动后访问 http://localhost:3000

## 部署到 Vercel

把仓库导入 Vercel 即可，无需额外配置：

- Framework Preset 选 `Other`
- Build Command 留空
- Output Directory 填 `public`

`api/time.js` 会自动成为 `/api/time` 接口，供页面获取服务器时间。

部署成功后可通过 `https://<项目名>.vercel.app` 访问。

## 技术栈

Node.js（内置 http 模块）、Vercel Serverless Functions
