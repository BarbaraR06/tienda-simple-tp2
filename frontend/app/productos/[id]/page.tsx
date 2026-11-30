import { Suspense } from "react";
import ProductDetail from "./product-detail";

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<main className="p-8" role="status">Cargando producto...</main>}>
      <ProductDetail />
    </Suspense>
  );
}
