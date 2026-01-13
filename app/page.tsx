"use client"
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { useState } from "react";

const screenshots = [
  "/img/1.png",
  "/img/2.png",
  "/img/3.png",
  "/img/4.png",
];

export default function App() {

     const router = useRouter();
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-zinc-950 text-white font-sans">

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-black/60 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">MyClient</h1>
          <div className="space-x-6 hidden md:block">
            <Link href="/auth/login" className="hover:text-blue-400">login</Link>
            <a href="#features" className="hover:text-blue-400">Features</a>
            <a href="#gallery" className="hover:text-blue-400">Gallery</a>
            <a href="#pricing" className="hover:text-blue-400">Pricing</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center text-center px-6 bg-gradient-to-b from-black to-zinc-950">
        <div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            MyClient Minecraft
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            The ultimate Fabric client for performance, visuals and domination.
          </p>
          <a
            href="#pricing"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold"
          >
            Get Access
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <h3 className="text-4xl font-bold text-center mb-16">Features</h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            ["⚡ Performance", "Optimized Fabric modules"],
            ["🎯 Combat", "Advanced PvP features"],
            ["🎨 Visuals", "Modern ClickGUI & HUD"],
            ["🛡 Security", "Safe & frequently updated"],
            ["🔧 Customization", "Fully configurable"],
            ["🚀 Updates", "Constant improvements"],
          ].map(([title, desc], i) => (
            <div
              key={i}
              className="bg-zinc-900 p-8 rounded-2xl border border-white/10 hover:border-blue-500 transition"
            >
              <h4 className="text-xl font-semibold mb-2">{title}</h4>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 px-6 bg-zinc-900">
        <h3 className="text-4xl font-bold text-center mb-16">Gallery</h3>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {screenshots.map((img, i) => (
            <div
              key={i}
              onClick={() => setSelected(img)}
              className="cursor-pointer overflow-hidden rounded-xl group"
            >
              <img
                src={img}
                className="group-hover:scale-110 transition duration-300"
              />
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            className="max-w-[90%] max-h-[90%] rounded-xl"
          />
        </div>
      )}

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6">
        <h3 className="text-4xl font-bold text-center mb-16">Pricing</h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            [1,"Basic", "$9.99", "1 Month"],
            [2,"Premium", "$19.99", "Lifetime"],
            [3,"VIP", "$29.99", "Lifetime + Beta"],
          ].map(([id,plan, price, time], i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl border ${
                i === 1
                  ? "border-blue-500 bg-zinc-900"
                  : "border-white/10 bg-zinc-950"
              }`}
            >
              <h4 className="text-2xl font-bold mb-4">{plan}</h4>
              <p className="text-4xl font-extrabold mb-4">{price}</p>
              <p className="text-gray-400 mb-6">{time}</p>
              <button 
              onClick={()=>{
                 router.push("/planes/"+plan.id)
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-white/10">
        © {new Date().getFullYear()} MyClient. Not affiliated with Mojang.
      </footer>
    </div>
  );
}
