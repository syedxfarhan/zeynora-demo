import Link from "next/link";
import React from "react";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function ConfirmationPage() {
  const orderId = Math.floor(100000 + Math.random() * 900000);
  return (
    <main className="container-page py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold">Thank you</h1>
      <p className="text-vine/80 mt-3">Your order #{orderId} has been placed successfully.</p>
      <div className="mt-8">
        <Link href="/catalogue" className="btn-primary">Continue Shopping</Link>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(ConfirmationPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


