import React, { useState, useEffect } from 'react';

const ROLES = ['sysadmin', 'area_admin', 'user'];
const ROLE_LABEL = { sysadmin: 'Sysadmin', area_admin: 'Area Admin', user: 'User' };
const LOCK_KEYS = ['region', 'province', 'district', 'brand'];

function callAdminApi(path, body, token) {
  return fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }
  , body: JSON.stringify(body) }).then(r => r.json());
}

export function AdminPanel({ isOpen, onClose, authToken }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: '', password: '', role: 'area_admin', region: '', province: '', district: '', brand: '' });
  const [resetCodes, setResetCodes] = useState({});
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (isOpen) loadUsers(); }, [isOpen]);

  function loadUsers() {
    callAdminApi('/api/admin/users', {}, authToken)
      .then(d => { if (d.ok) setUsers(d.users); });
  }

  function setField(k, v) { setForm(p => ({ ...p, [k]: v })); }

  async function addUser() {
    setError(''); setNotice('');
    if (!form.username || !form.password) { setError('กรอก username และ password'); return; }
    const lockedFilters = {};
    LOCK_KEYS.forEach(k => { if (form[k].trim()) lockedFilters[k] = form[k].trim(); });
    setLoading(true);
    const d = await callAdminApi('/api/admin/add-user', {
      username: form.username, password: form.password, role: form.role, lockedFilters
    }, authToken);
    setLoading(false);
    if (d.ok) {
      setNotice('เพิ่มผู้ใช้ ' + form.username + ' แล้ว');
      setForm({ username: '', password: '', role: 'area_admin', region: '', province: '', district: '', brand: '' });
      loadUsers();
    } else setError(d.error || 'เพิ่มไม่สำเร็จ');
  }

  async function deleteUser(username) {
    if (!window.confirm('ลบผู้ใช้ ' + username + '?')) return;
    setError(''); setNotice('');
    const d = await callAdminApi('/api/admin/delete-user', { username }, authToken);
    if (d.ok) { setNotice('ลบ ' + username + ' แล้ว'); loadUsers(); }
    else setError(d.error || 'ลบไม่สำเร็จ');
  }

  async function genResetCode(username) {
    setError(''); setNotice('');
    const d = await callAdminApi('/api/admin/reset-code', { username }, authToken);
    if (d.ok) setResetCodes(p => ({ ...p, [username]: d.resetCode }));
    else setError(d.error || 'สร้าง reset code ไม่สำเร็จ');
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer-panel" style={{ width: 'min(480px, 96vw)' }}>

        {/* Header */}
        <div className="drawer-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>จัดการผู้ใช้งาน</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Sysadmin เท่านั้น</div>
          </div>
          <button className="status-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="drawer-content custom-scrollbar">

          {/* Feedback */}
          {error && (
            <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', borderRadius: 10, padding: '10px 14px', fontSize: 13, marginBottom: 12 }}>
              {error}
            </div>
          )}
          {notice && (
            <div style={{ background: 'var(--success-bg)', color: 'var(--success)', borderRadius: 10, padding: '10px 14px', fontSize: 13, marginBottom: 12 }}>
              {notice}
            </div>
          )}

          {/* ── เพิ่มผู้ใช้ใหม่ ── */}
          <div className="drawer-section">
            <div className="drawer-section-title">เพิ่มผู้ใช้ใหม่</div>

            <input className="drawer-input" placeholder="Username" value={form.username}
              onChange={e => setField('username', e.target.value)} />
            <input className="drawer-input" type="password" placeholder="Password (อย่างน้อย 6 ตัว)" value={form.password}
              onChange={e => setField('password', e.target.value)} />

            {/* Role */}
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.04em' }}>Role</div>
              <div className="toggle-group">
                {ROLES.map(r => (
                  <button key={r} className={'toggle-btn' + (form.role === r ? ' active' : '')}
                    onClick={() => setField('role', r)}>{ROLE_LABEL[r]}</button>
                ))}
              </div>
            </div>

            {/* Locked filters (เฉพาะ area_admin / user) */}
            {(form.role === 'area_admin' || form.role === 'user') && (
              <div style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px', marginBottom: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>Lock Filter (เว้นว่างถ้าดูได้ทั้งหมด)</div>
                {LOCK_KEYS.map(k => (
                  <input key={k} className="drawer-input" placeholder={k} value={form[k]}
                    onChange={e => setField(k, e.target.value)}
                    style={{ marginBottom: 4 }} />
                ))}
              </div>
            )}

            <button className="drawer-btn primary" onClick={addUser} disabled={loading}>
              {loading ? 'กำลังเพิ่ม...' : '+ เพิ่มผู้ใช้'}
            </button>
          </div>

          {/* ── รายชื่อผู้ใช้ ── */}
          <div className="drawer-section">
            <div className="drawer-section-title">ผู้ใช้ทั้งหมด ({users.length})</div>

            {users.length === 0 && (
              <div style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>ยังไม่มีผู้ใช้</div>
            )}

            {users.map(u => (
              <div key={u.username} className="stat-box" style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{u.username}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {ROLE_LABEL[u.role] || u.role}
                      {u.lockedFilters && Object.keys(u.lockedFilters).length > 0 && (
                        <span style={{ marginLeft: 6, color: 'var(--warn)' }}>
                          🔒 {Object.entries(u.lockedFilters).map(([k, v]) => k + ':' + v).join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="drawer-btn" style={{ padding: '5px 10px', marginBottom: 0, fontSize: 12 }}
                      onClick={() => genResetCode(u.username)} title="สร้าง Reset Code">
                      🔑 Reset
                    </button>
                    <button className="drawer-btn danger" style={{ padding: '5px 10px', marginBottom: 0, fontSize: 12 }}
                      onClick={() => deleteUser(u.username)}>
                      ลบ
                    </button>
                  </div>
                </div>

                {/* Reset code แสดงหลัง generate */}
                {resetCodes[u.username] && (
                  <div style={{ marginTop: 8, background: 'var(--warn-bg)', border: '1px solid var(--warn)', borderRadius: 8, padding: '8px 10px', fontSize: 12 }}>
                    Reset code: <strong style={{ letterSpacing: 2 }}>{resetCodes[u.username]}</strong>
                    <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>(หมดอายุใน 24 ชม.)</span>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
