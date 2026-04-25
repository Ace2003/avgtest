const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('');
  console.log('  ★ 文字冒险游戏服务器已启动 ★');
  console.log('');
  console.log(`  网页版游戏地址：http://localhost:${PORT}`);
  console.log('');
  console.log('  请在浏览器中打开以上地址开始游戏。');
  console.log('');
  console.log('  命令行版游戏请运行：npm run cli 或 node cli.js');
  console.log('');
  console.log('='.repeat(60));
});
