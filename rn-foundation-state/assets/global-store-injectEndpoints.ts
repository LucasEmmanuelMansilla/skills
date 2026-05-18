/**
 * Patrón extraído de JuntosPlus src/stores/global.ts
 * Anonimizado: createJuntos → createFoundationApi
 */
import { createFoundationApi } from '../starter/src/core/api/foundationApi';

const baseApi = createFoundationApi({
  getDefaultParams: async () => ({
    platform: 'iOS',
    lang: 'esp',
    cid: '',
  }),
  afterResponseHook: async (response, api) => {
    if (response.error?.status === 401) {
      // refreshToken → CacheUtil.setAuth → dispatch
      return { refreshInitialQuery: true };
    }
    return { refreshInitialQuery: false };
  },
});

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCatalogProducts: builder.query<
      { id: string; name: string }[],
      void
    >({
      query: () => '/catalog/products',
      providesTags: ['Catalog'],
    }),
  }),
});

// En global.ts:
// [catalogApi.reducerPath]: catalogApi.reducer
// middleware: concat(catalogApi.middleware)
