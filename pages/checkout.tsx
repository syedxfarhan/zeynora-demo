import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { CheckoutModal } from "@/components/CheckoutModal";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <main className="container-page py-10">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="mt-6 card p-6">
        <h2 className="text-xl font-semibold">Order Summary</h2>
        <ul className="mt-3 space-y-2">
          {items.map((i) => (
            <li key={i.id} className="flex items-center justify-between">
              <span>
                {i.name} × {i.quantity}
              </span>
              <span>₹{(i.price * i.quantity).toLocaleString()}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-bronze/10 pt-4">
          <span className="text-vine/70">Subtotal</span>
          <span className="text-lg font-semibold">₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="mt-6">
          <button className="btn-primary" onClick={() => setOpen(true)}>
            Proceed to Payment
          </button>
        </div>
      </div>
      <CheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          clear();
          setOpen(false);
          router.push("/confirmation");
        }}
      />
    </main>
  );
}

export default dynamic(() => Promise.resolve(CheckoutPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


