"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaymentOptions({ plan, price }: { plan: string; price: number }) {
  const router = useRouter();
  const [method, setMethod] = useState<"stripe" | "paypal" | "card">("stripe");

  const handlePayment = async () => {
    // Redirige a tu API que crea sesión de pago
    router.push(`/api/checkout/${method}?plan=${plan}`);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-4 mb-6">
        <button
          className={`px-6 py-3 rounded-xl ${method === "stripe" ? "bg-blue-600" : "bg-zinc-800"}`}
          onClick={() => setMethod("stripe")}
        >
          Stripe
        </button>
        <button
          className={`px-6 py-3 rounded-xl ${method === "paypal" ? "bg-blue-600" : "bg-zinc-800"}`}
          onClick={() => setMethod("paypal")}
        >
          PayPal
        </button>
        <button
          className={`px-6 py-3 rounded-xl ${method === "card" ? "bg-blue-600" : "bg-zinc-800"}`}
          onClick={() => setMethod("card")}
        >
          Tarjeta
        </button>
      </div>

      <button
        onClick={handlePayment}
        className="bg-green-600 hover:bg-green-700 px-10 py-3 rounded-xl font-semibold"
      >
        Pagar ${price}
      </button>
    </div>
  );
}
