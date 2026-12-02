const { spawn, execSync } = require('node:child_process');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const isWin = process.platform === 'win32';

const services = [
  { name: 'server', script: 'dev:server', color: '\x1b[36m' },
  { name: 'client', script: 'dev:client', color: '\x1b[35m' },
];
const resetColor = '\x1b[0m';

const children = [];
let shuttingDown = false;

function pipeWithPrefix(stream, label, color, target) {
  let buffer = '';
  stream.setEncoding('utf8');
  stream.on('data', (chunk) => {
    buffer += chunk;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      target.write(`${color}[${label}]${resetColor} ${line}\n`);
    }
  });
  stream.on('end', () => {
    if (buffer) {
      target.write(`${color}[${label}]${resetColor} ${buffer}\n`);
      buffer = '';
    }
  });
}

function killChildTree(child) {
  if (!child || child.killed || child.exitCode !== null) return;
  if (isWin) {
    try {
      execSync(`taskkill /pid ${child.pid} /t /f`, { stdio: 'ignore' });
    } catch {
      // Abaikan jika proses sudah berhenti lebih dulu
    }
    return;
  }
  child.kill('SIGTERM');
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    killChildTree(child);
  }
  process.exit(exitCode);
}

for (const svc of services) {
  const cmd = isWin ? 'cmd.exe' : 'npm';
  const args = isWin ? ['/d', '/s', '/c', 'npm', 'run', svc.script] : ['run', svc.script];

  const child = spawn(cmd, args, {
    cwd: rootDir,
    env: { ...process.env, FORCE_COLOR: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  children.push(child);
  pipeWithPrefix(child.stdout, svc.name, svc.color, process.stdout);
  pipeWithPrefix(child.stderr, svc.name, svc.color, process.stderr);

  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.error(`[${svc.name}] berhenti dengan kode ${code ?? 0}. Menghentikan seluruh layanan...`);
      shutdown(code ?? 1);
    }
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
