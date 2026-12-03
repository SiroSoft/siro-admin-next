import type { components } from "@/types/api";

type ApiProduct = components["schemas"]["Product"];
type ProductRequest =
  | components["schemas"]["CreateProductRequest"]
  | components["schemas"]["UpdateProductRequest"];

/** API product plus the UI-only `image` alias the product form reads. */
export function mapProductFromApi(product: ApiProduct | undefined) {
  return { ...product, image: product?.cover_image };
}

export function mapProductToApi(product: ProductRequest & { image?: string | null }) {
  const { image, ...rest } = product;
  return { ...rest, cover_image: image || null };
}
