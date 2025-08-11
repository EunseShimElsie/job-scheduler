/**
 * server.js — Minimal Express API that runs backend/app.py and returns stdout.
 */
const express = require('express');
const { exec } = require('child_process');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());

// venv의 파이썬을 우선 사용(맥/윈도우 모두 대응). 없으면 'python'로 fallback.
const pyFromVenv = process.platform === 'win32'
  ? path.join(__dirname, 'myenvpy', 'Scripts', 'python.exe')
  : path.join(__dirname, 'myenvpy', 'bin', 'python');
const PY = require('fs').existsSync(pyFromVenv) ? pyFromVenv : 'python';

app.get('/', (req, res) => {
  const cwd = path.join(__dirname, 'backend'); // app.py가 있는 폴더
  exec(`${PY} app.py`, { cwd }, (error, stdout, stderr) => {
    if (error) {
      console.error('exec error:', error, stderr);
      return res.status(500).send('Error running Python script');
    }
    res.type('text/plain').send(stdout.trim());
  });
});

app.listen(PORT, () => {
  console.log(`Node server running at http://localhost:${PORT}`);
});
