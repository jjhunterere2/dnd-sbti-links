const fs = require('fs');
const dir = 'l';
if (!fs.existsSync(dir)) process.exit(0);
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.html')) continue;
  const p = dir + '/' + f;
  const src = fs.readFileSync(p, 'utf8');
  const m = src.match(/EXPIRES_AT:\s*([0-9T:\-]+Z)/);
  if (!m) continue;
  if (Date.now() < Date.parse(m[1])) continue;
  fs.writeFileSync(p, '<!DOCTYPE html>\n<html lang="zh-CN"><head><meta charset="UTF-8"><title>链接已失效</title>' +
    '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff7e8;' +
    'font-family:"Microsoft YaHei",sans-serif;color:#2e2a23}.box{max-width:420px;margin:24px;background:#fffdf7;' +
    'border:3px solid #2e2a23;border-radius:20px;padding:34px 28px;box-shadow:8px 8px 0 #2e2a23;text-align:center}' +
    'h1{font-size:30px;margin:0 0 10px}p{font-size:14px;line-height:1.8;color:#6f6659;margin:0}' +
    '.big{font-size:44px;margin-bottom:14px}</style></head><body><div class="box"><div class="big">⏳</div>' +
    '<h1>这个链接过期了</h1><p>每条分享链接只活 72 小时。<br>想要新的，找发链接的人再要一个。</p></div></body></html>');
  console.log('expired', p);
}
