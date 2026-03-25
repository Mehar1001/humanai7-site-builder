"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Activity, Mic, QrCode, ShoppingBag } from "lucide-react";

const stats = [
  {
    title: "QR Scans",
    value: "1,284",
    change: "+18.4%",
    icon: QrCode,
  },
  {
    title: "WhatsApp Leads",
    value: "342",
    change: "+11.2%",
    icon: Activity,
  },
  {
    title: "AI Calls",
    value: "512",
    change: "+29.8%",
    icon: Mic,
  },
  {
    title: "Store Orders",
    value: "78",
    change: "+7.6%",
    icon: ShoppingBag,
  },
];

export default function Cards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.article
            key={stat.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08, duration: 0.45 }}
            whileHover={{ y: -6, scale: 1.02, rotate: 0.5 }}
            whileTap={{ scale: 0.985 }}
            className={clsx(
              "card glow-orange panel-line p-5 sm:p-6",
              index === 0 && "xl:col-span-2",
            )}
          >
            <div className="mb-8 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-zinc-400">
                  {stat.title}
                </p>
                <h2 className="mt-3 text-4xl font-semibold text-white">
                  {stat.value}
                </h2>
              </div>
              <div className="rounded-2xl border border-orange-400/25 bg-orange-500/15 p-3 text-orange-200">
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="rounded-full bg-white/6 px-3 py-1 text-zinc-300">
                Live data feed
              </span>
              <span className="font-medium text-orange-300">{stat.change}</span>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
