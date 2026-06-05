import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_FILE = path.join(__dirname, 'users.json');
const JWT_SECRET = process.env.JWT_SECRET || 'sales-dashboard-secret-CHANGE-IN-PRODUCTION';

if (!process.env.JWT_SECRET) {
  console.warn('\x1b[33m[auth]\x1b[0m JWT_SECRET ไม่ได้ตั้งค่า — ใช้ค่า default (ไม่เหมาะกับ production)');
}

// ─── Users file ───────────────────────────────────────────────────────────────

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) {
    const defaults = [{
      id: '1',
      username: 'admin',
      passwordHash: bcrypt.hashSync('admin123', 10),
      role: 'super_admin',
      lockedFilters: {},
      resetCode: null,
      resetCodeExpires: null
    }];
    fs.writeFileSync(USERS_FILE, JSON.stringify(defaults, null, 2));
    console.log('\x1b[36m[auth]\x1b[0m สร้าง users.json พร้อม admin เริ่มต้น  (username: admin / password: admin123)');
    console.log('\x1b[33m[auth]\x1b[0m ⚠️  กรุณาเปลี่ยน password หลัง login ครั้งแรก');
    return defaults;
  }
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function userToPublic(u) {
  return { username: u.username, role: u.role, lockedFilters: u.lockedFilters || {} };
}

function verifyToken(token) {
  try { return jwt.verify(token, JWT_SECRET); } catch { return null; }
}

function issueToken(user) {
  const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString();
  const token = jwt.sign({ username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  return { token, expiresAt };
}

function isAdmin(role) {
  return role === 'super_admin' || role === 'admin';
}

// ─── Request helpers ──────────────────────────────────────────────────────────

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); }
    });
  });
}

function send(res, body) {
  const json = JSON.stringify(body);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Length', Buffer.byteLength(json));
  res.end(json);
}

// ─── Route handlers ───────────────────────────────────────────────────────────

async function handleAuth(req, res) {
  const { mode, ...payload } = await readBody(req);
  const users = loadUsers();

  if (mode === 'login') {
    const { username, password } = payload;
    if (!username || !password) return send(res, { ok: false, error: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน' });
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user || !bcrypt.compareSync(password, user.passwordHash))
      return send(res, { ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
    const { token, expiresAt } = issueToken(user);
    return send(res, { ok: true, auth: { token, expiresAt, user: userToPublic(user) } });
  }

  if (mode === 'verify_session') {
    const decoded = verifyToken(payload.token);
    if (!decoded) return send(res, { ok: false, error: 'session หมดอายุ กรุณาเข้าสู่ระบบใหม่' });
    const user = users.find(u => u.username === decoded.username);
    if (!user) return send(res, { ok: false, error: 'ไม่พบผู้ใช้' });
    const { token, expiresAt } = issueToken(user);
    return send(res, { ok: true, auth: { token, expiresAt, user: userToPublic(user) } });
  }

  if (mode === 'logout') return send(res, { ok: true });

  if (mode === 'change_password_public') {
    const { username, oldPassword, newPassword } = payload;
    if (!username || !oldPassword || !newPassword) return send(res, { ok: false, error: 'ข้อมูลไม่ครบถ้วน' });
    if (newPassword.length < 6) return send(res, { ok: false, error: 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร' });
    const idx = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    if (idx < 0 || !bcrypt.compareSync(oldPassword, users[idx].passwordHash))
      return send(res, { ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านเดิมไม่ถูกต้อง' });
    users[idx].passwordHash = bcrypt.hashSync(newPassword, 10);
    saveUsers(users);
    return send(res, { ok: true });
  }

  if (mode === 'reset_password') {
    const { username, resetCode, newPassword } = payload;
    if (!username || !resetCode || !newPassword) return send(res, { ok: false, error: 'ข้อมูลไม่ครบถ้วน' });
    if (newPassword.length < 6) return send(res, { ok: false, error: 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร' });
    const idx = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    if (idx < 0) return send(res, { ok: false, error: 'ไม่พบผู้ใช้' });
    const u = users[idx];
    if (!u.resetCode || u.resetCode !== resetCode) return send(res, { ok: false, error: 'รหัส reset ไม่ถูกต้อง' });
    if (u.resetCodeExpires && Date.now() > u.resetCodeExpires) return send(res, { ok: false, error: 'รหัส reset หมดอายุแล้ว' });
    users[idx].passwordHash = bcrypt.hashSync(newPassword, 10);
    users[idx].resetCode = null;
    users[idx].resetCodeExpires = null;
    saveUsers(users);
    return send(res, { ok: true });
  }

  send(res, { ok: false, error: 'ไม่รู้จัก mode: ' + mode });
}

async function handleAdmin(req, res, urlPath) {
  const authHeader = req.headers.authorization || '';
  const decoded = verifyToken(authHeader.replace('Bearer ', ''));
  if (!decoded || !isAdmin(decoded.role))
    return send(res, { ok: false, error: 'ไม่มีสิทธิ์' });

  const users = loadUsers();
  const body = await readBody(req);

  if (urlPath === '/api/admin/users')
    return send(res, { ok: true, users: users.map(userToPublic) });

  if (urlPath === '/api/admin/add-user') {
    const { username, password, role, lockedFilters } = body;
    const VALID = ['sysadmin', 'super_admin', 'admin', 'area_admin', 'user'];
    if (!username || !password || !role) return send(res, { ok: false, error: 'ต้องมี username, password และ role' });
    if (!VALID.includes(role)) return send(res, { ok: false, error: 'role ต้องเป็น: ' + VALID.join(', ') });
    if (password.length < 6) return send(res, { ok: false, error: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' });
    if (users.find(u => u.username.toLowerCase() === username.toLowerCase()))
      return send(res, { ok: false, error: 'ชื่อผู้ใช้นี้มีอยู่แล้ว' });
    const newUser = { id: String(Date.now()), username, passwordHash: bcrypt.hashSync(password, 10), role, lockedFilters: lockedFilters || {}, resetCode: null, resetCodeExpires: null };
    users.push(newUser);
    saveUsers(users);
    return send(res, { ok: true, user: userToPublic(newUser) });
  }

  if (urlPath === '/api/admin/delete-user') {
    const { username } = body;
    if (decoded.username === username) return send(res, { ok: false, error: 'ไม่สามารถลบบัญชีตัวเองได้' });
    const filtered = users.filter(u => u.username !== username);
    if (filtered.length === users.length) return send(res, { ok: false, error: 'ไม่พบผู้ใช้' });
    saveUsers(filtered);
    return send(res, { ok: true });
  }

  if (urlPath === '/api/admin/reset-code') {
    const { username } = body;
    const idx = users.findIndex(u => u.username === username);
    if (idx < 0) return send(res, { ok: false, error: 'ไม่พบผู้ใช้' });
    const code = Math.random().toString(36).slice(2, 10).toUpperCase();
    users[idx].resetCode = code;
    users[idx].resetCodeExpires = Date.now() + 24 * 60 * 60 * 1000;
    saveUsers(users);
    console.log(`\x1b[36m[auth]\x1b[0m reset code สำหรับ ${username}: \x1b[1m${code}\x1b[0m (หมดอายุใน 24 ชม.)`);
    return send(res, { ok: true, resetCode: code });
  }

  send(res, { ok: false, error: 'ไม่รู้จัก path: ' + urlPath });
}

// ─── Vite Plugin ──────────────────────────────────────────────────────────────

function createMiddleware() {
  return async (req, res, next) => {
    const url = req.url?.split('?')[0] || '';
    if (url === '/api/auth') return handleAuth(req, res);
    if (url.startsWith('/api/admin/')) return handleAdmin(req, res, url);
    next();
  };
}

export function authPlugin() {
  loadUsers(); // สร้าง users.json ถ้ายังไม่มี
  return {
    name: 'vite-plugin-auth',
    configureServer(server) {
      server.middlewares.use(createMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMiddleware());
    }
  };
}
