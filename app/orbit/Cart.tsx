"use client";
import { useState } from "react";
export function Cart({ price }: { price: number }) {
  const [quantity, set] = useState(0);
  return (
    <button
      onClick={() => set((q) => Math.min(25, q + 1))}
      disabled={quantity >= 25}
    >
      Add hat · Client total ${quantity * price}
    </button>
  );
}
