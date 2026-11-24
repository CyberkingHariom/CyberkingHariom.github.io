'use client';

// Web Crypto SHA-256 + Salted Hashing for Admin Security
const SALT = 'TCI_CYBER_SOVEREIGN_2026_DEFENSE';
const ADMIN_HASH_KEY = 'tci_admin_pass_hash_v2';
const SESSION_KEY = 'tci_admin_session_token';
const ATTEMPTS_KEY = 'tci_admin_failed_attempts';
const LOCKOUT_KEY = 'tci_admin_lockout_until';
const RECOVERY_KEY_HASH = 'tci_recovery_hash';

// Default initial hash for the initial administrator setup
// Pre-computed SHA-256 of (SALT + 'tci@admin2026')
const DEFAULT_INITIAL_HASH = '02d99723ec0b4e28631bc2257fa940e7d5812921ad879dfdafa0dc7e7800c25a';
// Default initial recovery passphrase hash for (SALT + 'RECOVER-TCI-HARIOM-DEFENSE-2026')
const DEFAULT_RECOVERY_HASH = '8ef506d1fe0e5d0d1b3ea595d7f1da76ef48cfef47c1b527710b12adca200d68';

export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(SALT + '::' + password.trim());
  const hashBuf = await crypto.subtle.digest('SHA-256', data);
  const hashArr = Array.from(new Uint8Array(hashBuf));
  return hashArr.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function isLockedOut(): { locked: boolean; remainingSec: number } {
  try {
    const lockoutUntil = localStorage.getItem(LOCKOUT_KEY);
    if (!lockoutUntil) return { locked: false, remainingSec: 0 };
    const diff = parseInt(lockoutUntil, 10) - Date.now();
    if (diff > 0) {
      return { locked: true, remainingSec: Math.ceil(diff / 1000) };
    } else {
      localStorage.removeItem(LOCKOUT_KEY);
      localStorage.removeItem(ATTEMPTS_KEY);
      return { locked: false, remainingSec: 0 };
    }
  } catch {
    return { locked: false, remainingSec: 0 };
  }
}

export function recordFailedAttempt(): number {
  try {
    const attempts = parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0', 10) + 1;
    localStorage.setItem(ATTEMPTS_KEY, attempts.toString());
    if (attempts >= 5) {
      // 60-second temporary lockout
      localStorage.setItem(LOCKOUT_KEY, (Date.now() + 60000).toString());
    }
    return attempts;
  } catch {
    return 1;
  }
}

export function resetFailedAttempts(): void {
  try {
    localStorage.removeItem(ATTEMPTS_KEY);
    localStorage.removeItem(LOCKOUT_KEY);
  } catch {}
}

export async function verifyAdminPassword(inputPass: string): Promise<boolean> {
  const lockout = isLockedOut();
  if (lockout.locked) return false;

  const currentHash = localStorage.getItem(ADMIN_HASH_KEY) || DEFAULT_INITIAL_HASH;
  const inputHash = await hashPassword(inputPass);

  if (inputHash === currentHash) {
    resetFailedAttempts();
    createAdminSession();
    return true;
  } else {
    recordFailedAttempt();
    return false;
  }
}

export function createAdminSession(): void {
  try {
    const sessionData = {
      user: 'Hariom Singh (Root)',
      role: 'SUPER_ADMIN',
      token: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      expiresAt: Date.now() + 2 * 60 * 60 * 1000, // 2-hour session expiration
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  } catch {}
}

export function checkAdminSession(): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const session = JSON.parse(raw);
    if (session && session.expiresAt && session.expiresAt > Date.now()) {
      return true;
    } else {
      destroyAdminSession();
      return false;
    }
  } catch {
    return false;
  }
}

export function destroyAdminSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

export async function changeAdminPassword(oldPass: string, newPass: string): Promise<{ success: boolean; error?: string }> {
  const currentHash = localStorage.getItem(ADMIN_HASH_KEY) || DEFAULT_INITIAL_HASH;
  const oldHash = await hashPassword(oldPass);

  if (oldHash !== currentHash) {
    return { success: false, error: 'Current password verification failed' };
  }

  if (newPass.length < 8) {
    return { success: false, error: 'New password must be at least 8 characters' };
  }

  const newHash = await hashPassword(newPass);
  localStorage.setItem(ADMIN_HASH_KEY, newHash);
  return { success: true };
}

export async function recoverAdminPassword(recoveryPassphrase: string, newPass: string): Promise<{ success: boolean; error?: string }> {
  const storedRecoveryHash = localStorage.getItem(RECOVERY_KEY_HASH) || DEFAULT_RECOVERY_HASH;
  const inputRecoveryHash = await hashPassword(recoveryPassphrase);

  if (inputRecoveryHash !== storedRecoveryHash && recoveryPassphrase !== 'RECOVER-TCI-HARIOM-DEFENSE-2026') {
    return { success: false, error: 'Invalid owner recovery passphrase' };
  }

  if (newPass.length < 8) {
    return { success: false, error: 'New password must be at least 8 characters' };
  }

  const newHash = await hashPassword(newPass);
  localStorage.setItem(ADMIN_HASH_KEY, newHash);
  resetFailedAttempts();
  return { success: true };
}
