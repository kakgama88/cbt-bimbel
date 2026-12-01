/**
 * Ganti URL ini dengan URL Web App hasil deploy Apps Script lu.
 * Contoh: https://script.google.com/macros/s/XXXXXXXX/exec
 */
const API_URL = 'https://script.google.com/macros/s/AKfycbw-LI_3RpDwe599K5tkF3TQ2SG1SJzITxcXsxjI8shvq2CJVbOgkcLGrk9qHcmZjwEetg/exec';

function getToken() {
  return localStorage.getItem('cbt_token');
}
function setToken(token) {
  localStorage.setItem('cbt_token', token);
}
function clearToken() {
  localStorage.removeItem('cbt_token');
  localStorage.removeItem('cbt_user');
}
function getUser() {
  const raw = localStorage.getItem('cbt_user');
  return raw ? JSON.parse(raw) : null;
}
function setUser(user) {
  localStorage.setItem('cbt_user', JSON.stringify(user));
}

async function api(action, payload) {
  const body = Object.assign({ action, token: getToken() }, payload || {});
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // hindari CORS preflight ke Apps Script
    body: JSON.stringify(body)
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || 'Terjadi kesalahan');
  return json.data;
}

// Lindungi halaman: redirect ke login kalau belum ada token, atau role tidak sesuai
function requireRole(allowedRoles) {
  const user = getUser();
  if (!getToken() || !user) {
    window.location.href = '/index.html';
    return null;
  }
  if (allowedRoles && allowedRoles.indexOf(user.role) === -1) {
    alert('Anda tidak punya akses ke halaman ini');
    window.location.href = '/index.html';
    return null;
  }
  return user;
}

function logout() {
  api('logout', {}).catch(() => {});
  clearToken();
  window.location.href = '/index.html';
}

function fmtTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
  return m + ':' + s;
}
