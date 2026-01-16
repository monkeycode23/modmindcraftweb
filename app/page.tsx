"use client"
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Zap, Shield, MousePointer2, Settings, Download, ChevronRight, X, Menu, Box } from "lucide-react";

const screenshots = [
  "/img/1.png",
  "/img/2.png",
  "/img/3.png",
  "/img/4.png",
];

export default function App() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 glass border-b-0 top-0 left-0 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Box className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold tracking-tighter">MyClient</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
            <Link href="/auth/login" className="hover:text-blue-400 transition-colors">Login</Link>
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#gallery" className="hover:text-blue-400 transition-colors">Gallery</a>
            <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
            <a href="#pricing" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]">
              Get Started
            </a>
          </div>

          <button className="md:hidden text-gray-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
             {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
           <div className="md:hidden glass border-t border-white/5 p-6 space-y-4 absolute w-full left-0 flex flex-col items-center">
              <Link href="/auth/login" className="text-gray-300 hover:text-white">Login</Link>
              <a href="#features" className="text-gray-300 hover:text-white">Features</a>
              <a href="#gallery" className="text-gray-300 hover:text-white">Gallery</a>
               <a href="#pricing" className="text-blue-400 font-bold">Get Started</a>
           </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-20 overflow-hidden mesh-bg">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-blue-300 mb-8 animate-fade-in">
             <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v2.0 Now Available
          </div>

          <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-tight">
            DOMINATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 text-glow">
              THE GAME
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The distinct Fabric client engineered for raw performance, 
            stunning visuals, and absolute advantage in every encounter.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#pricing"
              className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] flex items-center gap-2"
            >
              Get Access Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#gallery" className="px-8 py-4 glass hover:bg-white/10 rounded-xl font-bold text-lg transition-all border border-white/10 flex items-center gap-2">
               View Gallery
            </a>
          </div>

          {/* Floating Preview Card */}
          <div className="mt-20 mx-auto max-w-5xl animate-float">
             <div className="glass rounded-xl p-2 border-white/20 bg-black/50">
                <div className="aspect-video rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden relative">
                   {/* Placeholder for Hero Image/Video */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                   <img src="/img/1.png" alt="Client Preview" className="object-cover w-full h-full opacity-80" />
                   <div className="absolute bottom-8 left-8 z-20 text-left">
                      <h3 className="text-2xl font-bold">Next-Gen Visuals</h3>
                      <p className="text-gray-300">Experience Minecraft like never before.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-32 px-6 bg-black relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Features</h3>
            <h2 className="text-4xl md:text-5xl font-bold">Why Choose MyClient?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Extreme Performance", desc: "Optimized Fabric modules ensuring maximum FPS and zero input lag." },
              { icon: MousePointer2, title: "Advanced Combat", desc: "Crystal aura, aim assist, and hitbox visualization for PvP dominance." },
              { icon: Settings, title: "Deep Customization", desc: "Every module is fully configurable to suit your playstyle." },
              { icon: Shield, title: "Undetectable", desc: "Advanced randomization algorithms to keep you safe on servers." },
              { icon: Box, title: "Modern Visuals", desc: "Clean ClickGUI, customizable HUD, and smooth animations." },
              { icon: Download, title: "Cloud Configs", desc: "Save and share your configurations instantly with the community." },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-blue-500/50 transition-all duration-500 hover:bg-zinc-900 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-14 h-14 bg-black border border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-blue-500 transition-all duration-300">
                   <feature.icon className="w-7 h-7 text-blue-400" />
                </div>
                <h4 className="text-xl font-bold mb-3 relative z-10">{feature.title}</h4>
                <p className="text-gray-400 relative z-10 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-32 px-6 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16">Visual Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {screenshots.map((img, i) => (
              <div
                key={i}
                onClick={() => setSelected(img)}
                className="cursor-pointer overflow-hidden rounded-2xl border border-white/10 group relative aspect-video"
              >
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="px-4 py-2 bg-black/80 rounded-full text-sm font-bold backdrop-blur">View Full</span>
                </div>
                <img
                  src={img}
                  alt={`Screenshot ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center z-[100] p-6"
          onClick={() => setSelected(null)}
        >
          <button className="absolute top-6 right-6 text-white/50 hover:text-white transition">
            <X className="w-10 h-10" />
          </button>
          <img
            src={selected}
            className="max-w-full max-h-full rounded-lg shadow-2xl border border-white/10"
          />
        </div>
      )}

      {/* PRICING */}
      <section id="pricing" className="py-32 px-6 mesh-bg relative">
         <div className="absolute inset-0 bg-black/60"></div>
         <div className="relative z-10 max-w-7xl mx-auto">
          <h3 className="text-5xl font-bold text-center mb-20">Choose Your Plan</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {[
              {id: 1, name: "Basic", price: "$9.99", time: "1 Month", features: ["Access to Client", "Basic Support", "All Modules"]},
              {id: 2, name: "Premium", price: "$19.99", time: "Lifetime", features: ["Lifetime Access", "Priority Support", "Early Access", "Special Cape"], featured: true},
              {id: 3, name: "VIP", price: "$29.99", time: "Lifetime + Beta", features: ["Everything in Premium", "Direct Dev Contact", "Beta Features", "Custom Cape"]},
            ].map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded-3xl border flex flex-col relative transition-all duration-300 ${
                  plan.featured
                    ? "glass border-blue-500/50 shadow-[0_0_40px_rgba(37,99,235,0.2)] scale-105 z-20"
                    : "bg-zinc-950/80 border-white/10 hover:border-white/20 z-10"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                <p className="text-gray-400 mb-6 text-sm">{plan.time}</p>
                <div className="mb-8">
                  <span className="text-5xl font-black">{plan.price}</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                         {itemCheck()}
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>

                <button 
                onClick={()=>{
                   router.push("/planes/"+plan.id) // Assuming ID mapping is correct
                }}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.featured ? "bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/40" : "bg-white/10 hover:bg-white/20"
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-black border-t border-white/10 mobile-center">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                 <Box className="w-6 h-6 text-blue-500" />
                 <span className="font-bold text-xl">MyClient</span>
            </div>
            <div className="text-gray-500 text-sm">
               © {new Date().getFullYear()} MyClient. Not affiliated with Mojang Studios.
            </div>
            <div className="flex gap-6">
               <a href="#" className="text-gray-400 hover:text-blue-400 transition">Twitter</a>
               <a href="#" className="text-gray-400 hover:text-blue-400 transition">Discord</a>
               <a href="#" className="text-gray-400 hover:text-blue-400 transition">YouTube</a>
            </div>
         </div>
      </footer>
    </div>
  );
}

function itemCheck() {
  return (
    <svg className="w-3 h-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  )
}

