// Lovable Cloud client (loaded as ES module from CDN)
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const SUPABASE_URL = 'https://qztlzgfloywtipjxwxio.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6dGx6Z2Zsb3l3dGlwanh3eGlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2NjkxOTgsImV4cCI6MjA5NjI0NTE5OH0.OMk2SZwcVHVPgWz8Y9aYLZ7hNa-CfjV-X3vZqcBJ2RY';

export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, storage: localStorage }
});

// expose globally so non-module scripts can use it
window.sb = sb;

export async function getCurrentUser() {
  const { data } = await sb.auth.getUser();
  return data?.user ?? null;
}

export async function isAdmin(userId) {
  if (!userId) return false;
  const { data, error } = await sb.from('user_roles').select('role').eq('user_id', userId).eq('role', 'admin').maybeSingle();
  if (error) return false;
  return !!data;
}

// Render auth-aware nav buttons. Call on every page.
export async function renderAuthNav() {
  const cta = document.querySelector('.nav-cta');
  if (!cta) return;
  const user = await getCurrentUser();
  if (!user) {
    cta.innerHTML = `<a href="login.html" class="btn btn-outline">Login</a><a href="login.html?mode=signup" class="btn btn-primary">Register</a>`;
    return;
  }
  const admin = await isAdmin(user.id);
  const name = (user.user_metadata?.full_name || user.email || 'User').split(' ')[0];
  cta.innerHTML = `
    ${admin ? '<a href="admin.html" class="btn btn-outline">⚙️ Admin</a>' : ''}
    <span style="color:var(--muted);font-size:.85rem;font-weight:600">Hi, ${name}</span>
    <button id="eh-logout" class="btn btn-primary">Logout</button>
  `;
  document.getElementById('eh-logout')?.addEventListener('click', async () => {
    await sb.auth.signOut();
    location.href = 'index.html';
  });
}

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => { renderAuthNav(); });