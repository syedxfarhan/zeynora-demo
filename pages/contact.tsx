import React from "react";
import { FaInstagram, FaXTwitter, FaFacebookF, FaYoutube } from "react-icons/fa6";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";

function ContactPage() {
  return (
    <main className="container-page py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Contact</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="card p-6"
        >
          <div className="grid grid-cols-1 gap-4">
            <label className="text-sm text-vine/80">
              Name
              <input className="mt-1 w-full rounded-xl bg-white px-4 py-3 ring-1 ring-bronze/20 focus:outline-none focus:ring-bronze/40" />
            </label>
            <label className="text-sm text-vine/80">
              Email
              <input type="email" className="mt-1 w-full rounded-xl bg-white px-4 py-3 ring-1 ring-bronze/20 focus:outline-none focus:ring-bronze/40" />
            </label>
            <label className="text-sm text-vine/80">
              Message
              <textarea rows={5} className="mt-1 w-full rounded-xl bg-white px-4 py-3 ring-1 ring-bronze/20 focus:outline-none focus:ring-bronze/40" />
            </label>
            <button className="btn-primary mt-2">Send</button>
          </div>
        </form>
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Social</h2>
          <div className="mt-4 flex items-center gap-3 text-bronze">
            <a className="rounded-full p-3 ring-1 ring-bronze/20 hover:bg-golden hover:text-vine transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a className="rounded-full p-3 ring-1 ring-bronze/20 hover:bg-golden hover:text-vine transition-colors" href="https://x.com" target="_blank" rel="noreferrer"><FaXTwitter /></a>
            <a className="rounded-full p-3 ring-1 ring-bronze/20 hover:bg-golden hover:text-vine transition-colors" href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a className="rounded-full p-3 ring-1 ring-bronze/20 hover:bg-golden hover:text-vine transition-colors" href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
          </div>
          <div className="mt-6 text-sm text-vine/80">
            <p>Email: hello@zeynora.example</p>
            <p>Phone: +91-00000-00000</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default dynamic(() => Promise.resolve(ContactPage), { ssr: false });

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};


