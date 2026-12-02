import { detectIncognito } from 'detectincognitojs';
import { useToast } from '../composables/useToast';
import { readQuota, writeQuota, ensureQuotaSeeded } from './quota-storage.mjs';

export const MAX_GENERATIONS = 5;
export const RESET_WINDOW_MS = 86400000; // 24h

/**
 * WHAT THE PAGE SAYS UNDER THE GENERATE BUTTON (Release 1, Part B; the brief: "show a limit before the visitor hits
 * it"). A pure read of the same quota this gate spends, so the line and the gate cannot disagree. Generations and
 * edition conversions both spend it (`canGenerateStatblock` is called for each).
 *
 * @returns {{ kind: premium|private|unreadable|left|zero, left?: number, cap?: number, resetsAt?: number }}
 */
export function quotaLine({ premium = false, isPrivate = false, quota = null, now = Date.now(), cap = MAX_GENERATIONS, windowMs = RESET_WINDOW_MS } = {}) {
  if (premium) return { kind: 'premium' };
  if (isPrivate) return { kind: 'private' };
  if (!quota || quota.valid === false) return { kind: 'unreadable' };
  const elapsed = !quota.firstGenTime || now - quota.firstGenTime >= windowMs;
  const left = elapsed ? cap : Math.max(0, cap - (quota.count || 0));
  if (left > 0) return { kind: 'left', left, cap };
  return { kind: 'zero', left: 0, cap, resetsAt: quota.firstGenTime + windowMs };
}

export async function canGenerateStatblock(isPremium) {
  if (isPremium) {
    // Seed a fresh `_q` if missing so a future drop to free tier
    // lands in the standard fresh-window path instead of soft-recovery.
    await ensureQuotaSeeded('statblock');
    return true;
  }

  const toast = useToast();
  const incognitoResult = await detectIncognito();

  if (incognitoResult.isPrivate) {
    toast.warning(
      'Free generation requires standard browsing mode. Please switch from private browsing, or go Premium for unlimited access.',
      0,
      'incognito-warning',
    );
    return false;
  }

  // recoverAtCount opts into the soft-recovery path: if the user
  // deleted `_q` from `monsters` while keeping their saves, the wrapper
  // writes an at-cap state back so the gate surfaces the standard
  // rate-limit toast (24h cooldown) instead of a stuck error.
  const quota = await readQuota('statblock', { recoverAtCount: MAX_GENERATIONS });

  if (!quota.valid) {
    toast.warning(
      "Your generation tracking data couldn't be read. Clear this site's browser storage to reset, or go Premium for unlimited access.",
      0,
      'quota-invalid-warning',
    );
    return false;
  }

  const { count, firstGenTime } = quota;
  const now = Date.now();

  if (count >= MAX_GENERATIONS) {
    if (!firstGenTime || now - firstGenTime >= RESET_WINDOW_MS) {
      // Window elapsed — start a fresh count for this generation.
      await writeQuota('statblock', { count: 1, firstGenTime: now });
      return true;
    }
    const resetTime = new Date(firstGenTime + RESET_WINDOW_MS);
    toast.warning(
      `You've hit the daily limit (5 AI generations per 24 hours — statblocks and edition conversions). Resets at ${resetTime.toLocaleString()}.`,
      0,
      'rate-limit-warning',
    );
    return false;
  }

  await writeQuota('statblock', {
    count: count + 1,
    firstGenTime: count === 0 ? now : firstGenTime,
  });
  return true;
}
