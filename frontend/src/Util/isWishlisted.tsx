import type { Product } from "../types/productTypes";
import type { Wishlist } from "../types/wishlistTypes";

export function isWishlisted(wishlist: Wishlist | null, product: Product): boolean {
  return wishlist?.products?.some((p) => p.id === product.id) ?? false;
}