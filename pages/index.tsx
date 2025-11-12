import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import products from "@/data/products.json";
import { ProductCard } from "@/components/ProductCard";
import { GoldenDivider } from "@/components/GoldenDivider";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function Home() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  const featured = (products as any[]).slice(0, 4);

  return (
    <>
      <section ref={ref} className="relative overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          <Image
            src="https://picsum.photos/seed/zeynora-hero/1600/900.webp"
            alt="ZEYNORA Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/20 to-ivory" />
        </motion.div>
        <div className="container-page relative z-10 min-h-[70vh] flex flex-col items-start justify-end py-24">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl"
          >
            Emotionally Elegant Luxury
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut", delay: 0.1 }}
            className="text-lg md:text-xl text-vine/80 mt-4 max-w-xl"
          >
            Crafted in gold, bronze, and vine — designed for modern royalty.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
            className="mt-8"
          >
            <Link href="/catalogue" className="btn-primary">
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="container-page mt-10">
        <GoldenDivider />
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Featured</h2>
          <Link href="/catalogue" className="text-bronze underline underline-offset-4 hover:text-vine">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p as any} />
          ))}
        </div>
      </section>
    </>
  );
}

export default dynamic(() => Promise.resolve(Home), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};
