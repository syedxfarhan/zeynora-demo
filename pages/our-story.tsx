import Image from "next/image";
import React from "react";
import { GoldenDivider } from "@/components/GoldenDivider";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function OurStoryPage() {
  return (
    <main className="container-page py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Our Story</h1>
          <GoldenDivider />
          <p className="text-vine/80 leading-relaxed">
            ZEYNORA was born from a desire to capture emotion through couture — warmth, intimacy,
            and the subtle glow of golden light. Every piece is crafted to tell a story of
            modern royalty: confident, gentle, and timeless.
          </p>
          <p className="text-vine/80 leading-relaxed mt-4">
            Our design language blends bronze shadows, vine depth, and ivory softness, resulting in
            silhouettes that breathe with you and move like cinema.
          </p>
        </div>
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-bronze/10">
          <Image src="/images/hero.webp" alt="Founder portrait" fill className="object-cover" />
        </div>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(OurStoryPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


