import PaymentOptions from "@/app/components/PaymentsOptions";

// Datos de ejemplo
const plans = {
  basic: { price: 9.99, duration: "1 Month" },
  premium: { price: 19.99, duration: "Lifetime" },
  VIP: { price: 29.99, duration: "Lifetime + Beta" },
};

export default async function CheckoutPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan: planName } = await params; // ✅ desestructuramos la promesa
  const plan = plans[planName as keyof typeof plans];

  console.log(planName)
  if (!plan) return <div className="w-full h-screen flex justify-center items-center ">Plan no encontrado</div>;

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white px-6">
      <h2 className="text-4xl font-bold mb-4">{planName} Plan</h2>
      <p className="text-gray-400 mb-6">{plan.duration} - ${plan.price}</p>

      {/* Aquí usamos Client Component */}
      <PaymentOptions plan={planName} price={plan.price} />
    </div>
  );
}
