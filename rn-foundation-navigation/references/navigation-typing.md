# Navigation typing — ejemplo JuntosPlus

## 1. Enum de rutas

```typescript
// src/types/navigation/Routes.ts
export enum MainRoute {
  Cart = 'Cart',
  CatalogDetail = 'CatalogDetail',
}
```

## 2. Param list

```typescript
// src/types/navigation/Stacks.ts
export type MainStackParamList = {
  [MainRoute.Cart]: { cartTotal: number } | undefined;
  [MainRoute.CatalogDetail]: { productId: string };
};
```

## 3. Navigator tipado

```typescript
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator<MainStackParamList>();
```

## 4. Screen props

```typescript
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<MainStackParamList, MainRoute.Cart>;

const CartScreen: React.FC<Props> = ({ route, navigation }) => {
  const total = route.params?.cartTotal;
};
```

Referencia README JuntosPlus sección TypeScript.
