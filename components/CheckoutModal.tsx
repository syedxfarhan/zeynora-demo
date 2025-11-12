import { AnimatePresence, motion } from "framer-motion";
import React from "react";

export function CheckoutModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="card w-full max-w-md p-6">
              <h3 className="text-2xl font-bold">Confirm Order</h3>
              <p className="text-vine/70 mt-2">
                This is a mock payment for the demo. No charges will occur.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <button className="rounded-2xl px-4 py-3 ring-1 ring-bronze/30" onClick={onClose}>
                  Cancel
                </button>
                <button className="btn-primary flex-1" onClick={onConfirm}>
                  Pay Now
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


