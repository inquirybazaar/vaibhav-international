import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import PageHero from "@/components/ui/PageHero";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      ...(product.ogImage ? { images: [product.ogImage] } : {}),
    },
  };
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
     <PageHero
            eyebrow="Chemicals & Materials"
            title={product.name}
            highlight=""
            description="Titanium dioxide, pigment powders, carbon black, minerals and industrial chemicals."
            bannerImage="/images/hero_1.webp"
          />
    <ProductDetail product={product} related={getRelatedProducts(product, 4)} />

    </>

  );
}
