import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQty, subtotal, clear } = useCart();
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-ivory shadow-2xl ring-1 ring-bronze/10 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <div className="p-5 border-b border-bronze/10 flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-wide">Your Cart</h3>
              <button onClick={closeCart} className="rounded-full px-3 py-1 ring-1 ring-bronze/20 hover:bg-smoke">
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <p className="text-vine/70">Your cart is empty.</p>
              ) : (
                items.map((i) => (
                  <div key={i.id} className="flex items-center gap-4 border-b border-bronze/10 pb-4">
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden ring-1 ring-bronze/10">
                      <Image src={i.image_url} alt={i.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{i.name}</div>
                          <div className="text-sm text-vine/70">₹{(i.price * i.quantity).toLocaleString()}</div>
                        </div>
                        <button onClick={() => removeItem(i.id)} className="text-bronze/80 hover:text-bronze">
                          Remove
                        </button>
                      </div>
                      <div className="mt-2 inline-flex items-center gap-2">
                        <button className="rounded-full px-2 py-1 ring-1 ring-bronze/20" onClick={() => updateQty(i.id, i.quantity - 1)}>-</button>
                        <span className="min-w-6 text-center">{i.quantity}</span>
                        <button className="rounded-full px-2 py-1 ring-1 ring-bronze/20" onClick={() => updateQty(i.id, i.quantity + 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-5 space-y-3 border-t border-bronze/10">
              <div className="flex items-center justify-between">
                <span className="text-vine/70">Subtotal</span>
                <span className="text-lg font-semibold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-2xl px-4 py-3 ring-1 ring-bronze/30" onClick={clear}>Clear</button>
                <Link href="/checkout" onClick={closeCart} className="btn-primary flex-1 text-center">Checkout</Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}


