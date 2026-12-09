#!/usr/bin/env node
// 甜橙发票查验 · 技能自带 CLI（零依赖，Node 18+）
// 直连 fpzwcx.com REST API，无需 MCP 连接器；AppCode 存于 ~/.fpzwcx/appcode
// 参数口径见 references/invoice-types.md；错误码见 references/error-codes.md
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync, chmodSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, basename, dirname } from 'node:path';

const BASE = 'https://fpzwcx.com';
const CONFIG = join(homedir(), '.fpzwcx', 'appcode');
const REGISTER_URL = 'https://fpzwcx.com/apiv1/register.html';

// ---------- 参数解析 ----------
function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) { out[a.slice(2)] = next; i++; }
      else out[a.slice(2)] = true;
    } else out._.push(a);
  }
  return out;
}
const normDate = s => String(s || '').replace(/[-/.]/g, '').replace(/年|月/g, '').replace(/日$/, '');

// ---------- AppCode ----------
function getAppCode(flag) {
  if (typeof flag === 'string' && flag.length > 8) return flag;
  if (process.env.FPZWCX_APP_CODE) return process.env.FPZWCX_APP_CODE;
  if (existsSync(CONFIG)) {
    const code = readFileSync(CONFIG, 'utf8').trim();
    if (code) return code;
  }
  return null;
}
const NEED_APPCODE = { success: false, code: -1, needAppCode: true, message: `尚未配置 AppCode。请向用户索取（${REGISTER_URL} 注册获取），然后执行：node scripts/tcfpcy.mjs config --save <AppCode>` };

// ---------- 输出与退出 ----------
function fail(msg, extra = {}) {
  console.log(JSON.stringify({ success: false, code: -1, message: msg, ...extra }, null, 2));
  process.exit(1);
}
async function emit(r, fphm) {
  if (r && r.data && typeof r.data === 'object') await saveShots(r.data, fphm);
  console.log(JSON.stringify(r, null, 2));
  process.exit(r && r.success ? 0 : 1);
}

// ---------- HTTP ----------
async function api(path, body, appCode) {
  if (typeof fetch !== 'function') fail('当前 Node 版本过低（需 18+ 内置 fetch），请升级 Node 或改用 MCP 通道');
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 60_000);
  let res;
  body.from = 'g'
  try {
    res = await fetch(BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${appCode}` },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
  } catch (e) {
    fail(`网络请求失败：${e.message}（请检查网络是否能访问 fpzwcx.com）`);
  } finally { clearTimeout(timer); }
  const text = await res.text();
  try { return JSON.parse(text); } catch { fail(`响应非 JSON（HTTP ${res.status}）：${text.slice(0, 300)}`); }
}

// ---------- 截图落盘（base64 → 文件；URL → 下载后替换为本地路径） ----------
async function saveShots(data, fphm) {
  const saved = [];
  const put = (name, buf) => { try { writeFileSync(name, buf); saved.push(name); return true; } catch { return false; } };
  const dl = async (url, name) => { try { const r = await fetch(url); if (r.ok) return put(name, Buffer.from(await r.arrayBuffer())); } catch { /* 保留原值 */ } return false; };
  const base = `发票${fphm || '未知'}_查验截图`;
  if (data.screenshot) {
    const v = data.screenshot;
    if (/^https?:/.test(v)) await dl(v, `${base}.jpg`); else put(`${base}.jpg`, Buffer.from(v, 'base64'));
    delete data.screenshot;
  }
  if (data.qd_screenshot) {
    const v = data.qd_screenshot;
    if (/^https?:/.test(v)) await dl(v, `${base}_清单.jpg`); else put(`${base}_清单.jpg`, Buffer.from(v, 'base64'));
    delete data.qd_screenshot;
  }
  if (data.screenshotUrl && await dl(data.screenshotUrl, `${base}.jpg`)) data.screenshotUrl = `${base}.jpg`;
  if (data.qdScreenshotUrl && await dl(data.qdScreenshotUrl, `${base}_清单.jpg`)) data.qdScreenshotUrl = `${base}_清单.jpg`;
  if (saved.length) data._screenshots = saved;
}

// ---------- 文件转 base64 ----------
function fileToBase64(file, maxMB, label) {
  if (!existsSync(file)) fail(`文件不存在：${file}`);
  const buf = readFileSync(file);
  if (buf.length > maxMB * 1024 * 1024) fail(`${label}超出大小限制（≤${maxMB}MB）：${basename(file)} 当前 ${(buf.length / 1024 / 1024).toFixed(2)}MB`);
  return buf.toString('base64');
}

// ---------- 发票类型识别（本地规则，零费用） ----------
function detectType(fpdm, fphm) {
  const d = String(fpdm || ''), h = String(fphm || '');
  if (/^\d{20}$/.test(h)) {
    const c5 = h[4], c56 = h.slice(4, 6);
    if (c5 === '9') return { fplx: '83', fplxmc: '铁路电子客票', requiredParams: ['fphm', 'kprq', 'jshj'] };
    if (c5 === '8') return { fplx: '61', fplxmc: '航空运输电子客票行程单', requiredParams: ['fphm', 'kprq', 'jshj'] };
    if (c56 === '79') return { fplx: '72', fplxmc: '数电票（通行费发票）', requiredParams: ['fphm', 'kprq', 'jshj'] };
    return { fplx: '09', fplxmc: '数电发票', requiredParams: ['fphm', 'kprq', 'jshj'] };
  }
  if (/^\d{8}$/.test(d)) return { fplx: 'CZ', fplxmc: '财政票据', requiredParams: ['fpdm', 'fphm', 'kprq', 'je', 'jym'] };
  if (/^\d{12}$/.test(d)) {
    const t = d.slice(10, 12);
    const map = { '04': ['04', '增值税普通发票', 'jym'], '05': ['04', '增值税普通发票', 'jym'], '11': ['10', '增值税电子普通发票', 'jym'], '12': ['14', '增值税电子普通发票（通行费）', 'jym'], '06': ['11', '增值税普通发票（卷票）', 'jym'], '07': ['11', '增值税普通发票（卷票）', 'jym'], '13': ['08', '增值税电子专用发票', 'bhsje'], '17': ['15', '二手车销售统一发票', 'bhsje'] };
    if (d[0] !== '0' && d[7] === '2') return { fplx: '03', fplxmc: '机动车销售统一发票', requiredParams: ['fpdm', 'fphm', 'kprq', 'bhsje'] };
    if (d[0] === '0' && map[t]) return { fplx: map[t][0], fplxmc: map[t][1], requiredParams: ['fpdm', 'fphm', 'kprq', map[t][2]] };
  }
  if (/^\d{10}$/.test(d)) {
    const c8 = d[7];
    if (c8 === '1' || c8 === '5') return { fplx: '01', fplxmc: '增值税专用发票', requiredParams: ['fpdm', 'fphm', 'kprq', 'bhsje'] };
    if (c8 === '7' || c8 === '2') return { fplx: '02', fplxmc: '货物运输业增值税专用发票', requiredParams: ['fpdm', 'fphm', 'kprq', 'bhsje'] };
    if (c8 === '6' || c8 === '3') return { fplx: '04', fplxmc: '增值税普通发票', requiredParams: ['fpdm', 'fphm', 'kprq', 'jym'] };
  }
  return { fplx: null, fplxmc: '无法识别（特殊票种请参考 references/invoice-types.md，或改用 MCP 通道）', requiredParams: null };
}

// ---------- 主入口 ----------
const [cmd, ...rest] = process.argv.slice(2);
const a = parseArgs(rest);

switch (cmd) {
  case 'config': {
    if (a.save) {
      const code = String(typeof a.save === 'string' ? a.save : a._[0] || '').trim();
      if (code.length < 8) fail(`AppCode 格式不对，请到 ${REGISTER_URL} 获取`);
      try {
        mkdirSync(dirname(CONFIG), { recursive: true }); // 首次使用时 ~/.fpzwcx 还不存在
        writeFileSync(CONFIG, code + '\n', { mode: 0o600 });
      } catch (e) {
        fail(`AppCode 无法保存到本机（${e.message}）。可改为：在客户端设置环境变量 FPZWCX_APP_CODE，或每次查验时加参数 --app-code <AppCode>`);
      }
      try { chmodSync(CONFIG, 0o600); } catch { /* Windows 无需处理 */ }
      console.log(JSON.stringify({ success: true, message: `AppCode 已保存到 ${CONFIG}（仅存本机，请勿外传）` }, null, 2));
      process.exit(0);
    }
    if (a.clear) {
      if (existsSync(CONFIG)) unlinkSync(CONFIG);
      console.log(JSON.stringify({ success: true, message: '已清除本地 AppCode' }, null, 2));
      process.exit(0);
    }
    const code = getAppCode(a['app-code']);
    console.log(JSON.stringify({ success: true, configured: !!code, masked: code ? code.slice(0, 4) + '****' + code.slice(-4) : null, configPath: CONFIG }, null, 2));
    process.exit(0);
    break;
  }
  case 'detect': {
    if (!a.fphm && !a.fpdm) fail('需要 --fpdm 或 --fphm 参数');
    console.log(JSON.stringify({ success: true, data: detectType(a.fpdm, a.fphm) }, null, 2));
    process.exit(0);
    break;
  }
  case 'check':
  case 'receipt': {
    const appCode = getAppCode(a['app-code']);
    if (!appCode) { console.log(JSON.stringify(NEED_APPCODE, null, 2)); process.exit(2); }
    const vat = cmd === 'check';
    const required = vat ? ['fphm', 'kprq'] : ['fpdm', 'fphm', 'kprq', 'je', 'jym'];
    for (const k of required) if (!a[k]) fail(`缺少必填参数 ${k}（各票种参数要求见 references/invoice-types.md）`);
    const body = {};
    for (const k of vat ? ['fpdm', 'fphm', 'kprq', 'bhsje', 'jym', 'jshj'] : ['fpdm', 'fphm', 'kprq', 'je', 'jym', 'jkr']) if (a[k]) body[k] = String(a[k]);
    body.kprq = normDate(body.kprq);
    if (vat && a.fresh === true) body.fresh = true;
    if (a.screenshot) Object.assign(body, vat ? { withScreenshot: true, withQdScreenshot: true, fullScreen: true, sDPR: 2 } : { withScreenshot: true, fullScreen: true });
    const r = await api(vat ? '/v1/check_zzs/info' : '/v1/check_czpj/info', body, appCode);
    await emit(r, body.fphm);
    break;
  }
  case 'pdf':
  case 'ocr': {
    const appCode = getAppCode(a['app-code']);
    if (!appCode) { console.log(JSON.stringify(NEED_APPCODE, null, 2)); process.exit(2); }
    const body = {};
    if (a.file) body.base64 = fileToBase64(String(a.file), cmd === 'pdf' ? 1 : 4, cmd === 'pdf' ? 'PDF/OFD' : '图片');
    else if (a.url) body.url = String(a.url);
    else fail('需要 --file <本地路径> 或 --url <公网地址>');
    if (a.screenshot) Object.assign(body, { withScreenshot: true, withQdScreenshot: true, fullScreen: true, sDPR: 2 });
    const r = await api(cmd === 'pdf' ? '/v1/check_fp/pdf' : '/v1/check_fp/ocr', body, appCode);
    await emit(r, r?.data?.fphm);
    break;
  }
  default:
    console.log(`甜橙发票查验 CLI（技能自带，无需 MCP）

用法：
  node scripts/tcfpcy.mjs config --save <AppCode>     # 首次配置 AppCode（存 ~/.fpzwcx/appcode）
  node scripts/tcfpcy.mjs config                      # 查看配置状态
  node scripts/tcfpcy.mjs check  --fphm 26362000000265202971 --kprq 2026-02-12 --jshj 4707.80 [--fpdm --bhsje --jym] [--fresh] [--screenshot]
  node scripts/tcfpcy.mjs receipt --fpdm 44060125 --fphm 0467374181 --kprq 2025-11-15 --je 210.24 --jym 2ceaef [--screenshot]
  node scripts/tcfpcy.mjs pdf    --file 发票.pdf | --url https://... [--screenshot]
  node scripts/tcfpcy.mjs ocr    --file 发票.png | --url https://... [--screenshot]
  node scripts/tcfpcy.mjs detect --fpdm 012345678901 | --fphm 26362...

说明：
  - 参数口径与 MCP 一致（references/invoice-types.md）；kprq 支持 2025-01-01 或 20250101
  - --screenshot 自动保存税局查验截图到当前目录（JPEG），并在 data._screenshots 返回路径
  - AppCode 优先读环境变量 FPZWCX_APP_CODE，其次 ~/.fpzwcx/appcode（config --save 写入）
  - 不方便落盘时，每次调用加 --app-code <AppCode>（优先级最高，不落盘）
  - 特殊票种（通用定额/浙江/江苏通行费/云南区块链）请改用 MCP 通道`);
    process.exit(cmd ? 1 : 0);
}
