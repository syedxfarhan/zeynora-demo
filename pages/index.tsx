import Link from "next/link";
import { motion } from "framer-motion";
import products from "@/data/products.json";
import { ProductCard } from "@/components/ProductCard";
import { GoldenDivider } from "@/components/GoldenDivider";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function Home() {
  const featured = (products as any[]).slice(0, 4);

  return (
    <>
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center text-ivory overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-label="Zeynora fashion video background"
          poster="/images/hero.webp"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-45 brightness-[0.85]"
          src="https://ocyrzltnsbubtxlnadbq.supabase.co/storage/v1/object/public/public_pictures/zeynora%20vid.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#5b3a29]/60 to-transparent z-[1]" />

        <div className="relative z-[2] space-y-6 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0 }}
            className="text-5xl md:text-6xl font-playfair font-bold text-[#fffaf0]"
          >
            Where Modern Luxury Meets Emotion.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
            className="text-lg md:text-xl text-[#f6e27f] font-poppins"
          >
            Cinematic fashion for the modern woman.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.4 }}
            className="flex justify-center mt-6"
          >
            <Link
              href="/catalogue"
              className="bg-[#f6e27f] text-[#5b3a29] px-6 py-3 rounded-2xl font-poppins font-semibold uppercase hover:shadow-[0_0_15px_#f6e27f80] transition"
            >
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
