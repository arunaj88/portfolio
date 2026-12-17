"use client";

import { motion } from "framer-motion";
import { Bell, CheckCircle2, GitBranch, Layers, Smartphone } from "lucide-react";

/**
 * Abstract "mobile engineering" visual: a device showing a clean-architecture stack and
 * release pipeline, with floating code and notification cards. Purely decorative.
 */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[520px] w-full max-w-[440px] select-none">
      {/* glows */}
      <div className="glow absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line opacity-60" />

      {/* device */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="absolute left-1/2 top-1/2 h-[460px] w-[228px] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative h-full w-full rounded-[2.6rem] border border-line-strong bg-bg-elevated p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]">
          <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-surface">
            {/* dynamic island */}
            <div className="absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black/80" />
            {/* status bar */}
            <div className="flex items-center justify-between px-5 pt-3 font-mono text-[9px] text-subtle">
              <span>9:41</span>
              <span className="flex gap-1">
                <span className="h-1.5 w-3 rounded-sm bg-subtle/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-subtle/60" />
              </span>
            </div>

            <div className="space-y-3 px-4 pt-7">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-2 w-14 rounded bg-subtle/40" />
                  <div className="mt-1.5 h-3 w-24 rounded bg-fg/80" />
                </div>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-accent to-accent-2" />
              </div>

              {/* architecture layers */}
              <div className="rounded-2xl border border-line bg-surface-2 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-wider text-subtle">
                  <Layers className="h-3 w-3" /> Architecture
                </div>
                {["Presentation", "Domain", "Data"].map((layer, i) => (
                  <div
                    key={layer}
                    className="mb-1.5 flex items-center justify-between rounded-lg border border-line bg-surface px-2.5 py-1.5 last:mb-0"
                  >
                    <span className="text-[10px] font-medium text-fg">{layer}</span>
                    <span
                      className="h-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2"
                      style={{ width: `${48 - i * 10}px`, opacity: 1 - i * 0.2 }}
                    />
                  </div>
                ))}
              </div>

              {/* release pipeline */}
              <div className="rounded-2xl border border-line bg-surface-2 p-3">
                <div className="mb-2.5 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-wider text-subtle">
                  <GitBranch className="h-3 w-3" /> Release
                </div>
                <div className="flex items-center justify-between">
                  {["Build", "Test", "TestFlight", "Store"].map((step, i) => (
                    <div key={step} className="flex flex-col items-center gap-1">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          i < 3 ? "bg-accent text-accent-fg" : "border border-accent/60 text-accent"
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                      </span>
                      <span className="text-[8px] text-muted">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="h-16 rounded-2xl border border-line bg-surface-2" />
                <div className="h-16 rounded-2xl bg-gradient-to-br from-accent/25 to-accent-2/10" />
              </div>
            </div>

            {/* home indicator */}
            <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-fg/30" />
          </div>
        </div>
      </motion.div>

      {/* floating code card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="absolute left-0 top-16 sm:-left-6"
      >
        <div className="animate-float-slow card w-[190px] p-3 font-mono text-[10px] leading-relaxed">
          <div className="mb-2 flex gap-1">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <div>
            <span className="text-accent-2">class</span> <span className="text-fg">FeedBloc</span>
          </div>
          <div className="pl-2 text-muted">
            <span className="text-accent-2">extends</span> Bloc&lt;Event, State&gt;
          </div>
          <div className="pl-2 text-subtle">{"// clean, testable"}</div>
        </div>
      </motion.div>

      {/* floating notification */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="absolute bottom-20 right-0 sm:-right-4"
      >
        <div className="card flex w-[178px] items-center gap-2.5 p-3" style={{ animation: "float-slow 8s ease-in-out 1s infinite" }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Bell className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="text-[10px] font-semibold text-fg">Push via APNs</div>
            <div className="text-[9px] text-muted">Real-time delivery</div>
          </div>
        </div>
      </motion.div>

      {/* floating platform chip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75 }}
        className="absolute right-4 top-6 sm:right-0"
      >
        <div className="card flex items-center gap-2 px-3 py-2 text-[10px] font-medium text-fg">
          <Smartphone className="h-3.5 w-3.5 text-accent" />
          Flutter · Swift
        </div>
      </motion.div>
    </div>
  );
}
