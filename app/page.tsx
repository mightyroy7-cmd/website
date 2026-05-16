"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight">
            Suyathi Capital
          </h1>

          <p className="text-zinc-400 mt-6 text-xl max-w-2xl mx-auto">
            Smarter market strategies. Higher potential returns.
            Minimal effort. Maximum precision.
          </p>

          <div className="flex gap-4 justify-center mt-10">
  <button
    onClick={() => alert("Welcome to Suyathi Capital")}
    className="bg-white text-black px-6 py-3 rounded-full hover:scale-105 transition"
  >
    Start Investing
  </button>

  <button
    onClick={() =>
      window.scrollTo({
        top: 1000,
        behavior: "smooth",
      })
    }
    className="border border-zinc-700 px-6 py-3 rounded-full hover:bg-zinc-900 transition flex items-center gap-2"
  >
    Learn More <ArrowRight size={18} />
  </button>
</div>
        </motion.div>

        {/* Background Glow */}
        <div className="absolute w-[600px] h-[600px] bg-blue-500/20 blur-3xl rounded-full top-20"></div>
      </section>

      {/* FEATURES */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-blue-500 transition">
            <TrendingUp className="mb-6 text-blue-400" size={40} />
            <h2 className="text-2xl font-semibold mb-4">
              Higher Profit Potential
            </h2>
            <p className="text-zinc-400">
              Advanced market analysis designed to improve trading outcomes.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-blue-500 transition">
            <BarChart3 className="mb-6 text-purple-400" size={40} />
            <h2 className="text-2xl font-semibold mb-4">
              Real-Time Analytics
            </h2>
            <p className="text-zinc-400">
              Powerful data insights delivered instantly.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-blue-500 transition">
            <ShieldCheck className="mb-6 text-green-400" size={40} />
            <h2 className="text-2xl font-semibold mb-4">
              Secure Strategies
            </h2>
            <p className="text-zinc-400">
              Intelligent systems built with reliability and precision.
            </p>
          </div>
        </motion.div>
      </section>

      {/* BIG SECTION */}
      <section className="py-40 text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-semibold"
        >
          Trade Beyond Limits.
        </motion.h2>

        <p className="text-zinc-500 mt-8 max-w-2xl mx-auto text-xl">
          Suyathi Capital combines strategy, technology, and precision
          to help investors unlock greater opportunities.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-10 text-center text-zinc-500">
        © 2026 Suyathi Capital. All rights reserved.
      </footer>
    </main>
  );
}