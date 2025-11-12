import React, { useMemo, useState } from "react";
import products from "@/data/products.json";
import { ProductCard } from "@/components/ProductCard";
import { GoldenDivider } from "@/components/GoldenDivider";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function CataloguePage() {
  const [category, setCategory] = useState<string>("All");
  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    (products as any[]).forEach((p) => set.add(p.category));
    return Array.from(set.values());
  }, []);

  const filtered = useMemo(() => {
    return (products as any[]).filter((p) => (category === "All" ? true : p.category === category));
  }, [category]);

  return (
    <main className="container-page py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Catalogue</h1>
      <GoldenDivider />
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-2xl px-4 py-2 ring-1 ring-bronze/20 transition-colors ${category === c ? "bg-golden text-vine" : "hover:bg-smoke"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p as any} />
        ))}
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(CataloguePage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


