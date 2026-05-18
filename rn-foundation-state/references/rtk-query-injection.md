# RTK Query — injectEndpoints

## Base API

```typescript
const baseApi = createFoundationApi({ getDefaultParams, afterResponseHook });
```

## Extender por feature

```typescript
export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => '/catalog/products',
      providesTags: ['Catalog'],
    }),
  }),
});
```

## Registrar en store

El reducer y middleware del `reducerPath` base incluyen endpoints inyectados automáticamente.

## Hooks generados

```typescript
const { data, isLoading } = catalogApi.useGetProductsQuery();
```

Ver `examples/global-store-injectEndpoints.ts`.
