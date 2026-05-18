/**
 * Patrón extraído de JuntosPlus src/hooks/auth/useAuth.ts
 * Orden crítico: CacheUtil primero, Redux después
 */
import CacheUtil from '../starter/src/utils/cache/CacheUtils';
import { AuthData } from '../starter/src/stores/slices/authSlice';

export const updateAuthDataPattern = async (
  newData: AuthData,
  dispatch: (action: unknown) => void,
  setAuthData: (payload: AuthData) => { type: string },
  setAuthLoading: (v: boolean) => { type: string },
) => {
  try {
    dispatch(setAuthLoading(true));
    const cacheResult = await CacheUtil.setAuth(newData);
    if (!cacheResult.hasError) {
      dispatch(setAuthData(newData));
    }
    return { hasError: cacheResult.hasError };
  } catch {
    return { hasError: true };
  } finally {
    dispatch(setAuthLoading(false));
  }
};
