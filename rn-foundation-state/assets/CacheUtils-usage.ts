/**
 * Patrón extraído de JuntosPlus src/utils/cache/CacheUtils.ts
 */
import CacheUtil from '../starter/src/utils/cache/CacheUtils';

export async function persistSessionExample() {
  const auth = await CacheUtil.getAuth();
  if (auth?.token) {
    return { restored: true, auth };
  }

  await CacheUtil.setAuth({
    token: 'new-token',
    userId: 'user-1',
    expiresOn: Date.now() + 86400000,
  });

  await CacheUtil.setCountry('MX');
  return { restored: false };
}

export async function logoutExample() {
  await CacheUtil.clearAuth();
}
