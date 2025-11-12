import { useEffect } from "react";
import React from "react";
import { useCart } from "@/context/CartContext";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function CartPage() {
  const { openCart } = useCart();
  useEffect(() => {
    openCart();
  }, [openCart]);
  return (
    <main className="container-page py-10">
      <h1 className="text-3xl font-bold">Cart</h1>
      <p className="text-vine/70 mt-2">The cart drawer has been opened.</p>
    </main>
  );
}

export default dynamic(() => Promise.resolve(CartPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


