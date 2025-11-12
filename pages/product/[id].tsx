import Image from "next/image";
import Link from "next/link";
import products from "@/data/products.json";
import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { GoldenDivider } from "@/components/GoldenDivider";
import type { GetStaticPaths, GetStaticProps } from "next";

type Product = (typeof products)[number];

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = (products as any[]).map((p) => ({ params: { id: String(p.id) } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = Number(params?.id);
  const product = (products as any[]).find((p) => p.id === id) || null;
  return { props: { product } };
};

export default function ProductDetailPage({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <main className="container-page py-10">
        <p className="text-vine/70">Loading product…</p>
      </main>
    );
  }

  return (
    <main className="container-page py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden ring-1 ring-bronze/10">
          <Image src={product.image_url} alt={product.name} fill className="object-cover" priority />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
          <GoldenDivider />
          <div className="text-bronze text-2xl font-semibold">₹{product.price.toLocaleString()}</div>
          <p className="text-vine/80 mt-3">{product.description}</p>
          <div className="mt-6 flex items-center gap-4">
            <div className="inline-flex items-center gap-2">
              <button className="rounded-full px-3 py-1 ring-1 ring-bronze/20" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
              <span className="min-w-8 text-center">{qty}</span>
              <button className="rounded-full px-3 py-1 ring-1 ring-bronze/20" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button
              className="btn-primary"
              onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image_url: product.image_url }, qty)}
            >
              Add to Cart
            </button>
          </div>
          <div className="mt-6">
            <Link href="/catalogue" className="text-bronze underline underline-offset-4 hover:text-vine">
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}