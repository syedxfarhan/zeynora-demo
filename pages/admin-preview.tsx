import React from "react";
import { AnalyticsChart } from "@/components/AnalyticsChart";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function AdminPreviewPage() {
  return (
    <main className="container-page py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Admin Preview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="card p-6">
          <div className="text-sm text-vine/70">Revenue (Mock)</div>
          <div className="text-2xl font-semibold mt-2">₹ 12,43,000</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-vine/70">Orders</div>
          <div className="text-2xl font-semibold mt-2">342</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-vine/70">Avg. Order Value</div>
          <div className="text-2xl font-semibold mt-2">₹ 3,635</div>
        </div>
      </div>
      <div className="card p-6 mt-6">
        <AnalyticsChart />
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(AdminPreviewPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


