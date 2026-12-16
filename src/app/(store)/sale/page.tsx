import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/product/shop-browser";
import { getCategories, getProducts } from "@/lib/data";
import { isOnSale } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Sale: limited-time prices",
  description: "Pieces with a confirmed markdown in the Haji Queens collection.",
};

export const dynamic = "force-dynamic";

export default async function SalePage() {
  const [categories, allProducts] = await Promise.all([getCategories(), getProducts({ sort: "newest" })]);
  const products = allProducts.filter(isOnSale);

  return (
    <>
      <header className="wrap grid gap-x-12 gap-y-4 pb-8 pt-10 md:grid-cols-[1.2fr_1fr] md:items-end md:pb-12 md:pt-16">
        <div>
          <p className="home-eyebrow">The edit at a better price</p>
          <h1 className="t-title mt-4">Sale</h1>
        </div>
        <p className="t-body md:justify-self-end">
          A small, considered selection with a confirmed markdown. Prices are shown exactly as they appear at checkout.
        </p>
      </header>
      <Suspense>
        <ShopBrowser products={products} categories={categories} active="sale" editorial />
      </Suspense>
    </>
  );
}
