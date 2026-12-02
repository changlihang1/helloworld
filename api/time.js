// api/time.js —— Vercel Serverless Function
// 部署到 Vercel 后自动成为接口：https://你的域名/api/time
module.exports = (req, res) => {
  const now = new Date();
  const beijing = now.toLocaleString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    iso: now.toISOString(),
    beijing: beijing,
    timestamp: now.getTime(),
    server: 'vercel',
  });
};
