import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import React from "react";
import { useCart } from "@/context/CartContext";

export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  description: string;
  image_url: string;
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="card hover-glow overflow-hidden"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square w-full">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            priority={false}
          />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <span className="text-bronze font-semibold">₹{product.price.toLocaleString()}</span>
        </div>
        <p className="text-sm text-vine/70 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center gap-3">
          <Link href={`/product/${product.id}`} className="rounded-2xl px-4 py-2 ring-1 ring-bronze/30 text-vine hover:bg-smoke transition-colors">
            View
          </Link>
          <button
            className="btn-primary"
            onClick={() =>
              addItem({ id: product.id, name: product.name, price: product.price, image_url: product.image_url }, 1)
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}


