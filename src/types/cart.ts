import type { ProductSize } from './product';

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  marathiName: string;
  image: string;
  size: ProductSize;
  quantity: number;
};
