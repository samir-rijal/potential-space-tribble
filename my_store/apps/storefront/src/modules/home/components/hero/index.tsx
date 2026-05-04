import { Github } from "@medusajs/icons";
import { Button, Heading } from "@modules/common/components/ui";


import {
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react"

const Hero = () => {
  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden bg-[#050816] text-white">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-500/20 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute -right-40 top-32 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-[120px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />

      <div className="relative z-10 mx-auto grid min-h-[82vh] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
        {/* Left content */}
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-yellow-300 shadow-lg backdrop-blur-md">
            <Sparkles size={16} />
            Premium Collection 2026
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
            Elevate Your Style with{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Premium Products
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Discover handpicked fashion, electronics, accessories, and daily
            essentials crafted for modern living with royal quality and trusted
            service.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="/store"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 px-8 py-4 text-sm font-bold text-slate-950 shadow-[0_20px_60px_rgba(245,158,11,0.35)] transition hover:scale-105 hover:shadow-[0_25px_80px_rgba(245,158,11,0.45)]"
            >
              Shop Now
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="/collections"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950"
            >
              Explore Collections
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md lg:justify-start">
              <Truck className="text-yellow-400" size={22} />
              <span className="text-sm text-slate-200">Fast Delivery</span>
            </div>

            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md lg:justify-start">
              <ShieldCheck className="text-yellow-400" size={22} />
              <span className="text-sm text-slate-200">Secure Payment</span>
            </div>

            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-md lg:justify-start">
              <BadgeCheck className="text-yellow-400" size={22} />
              <span className="text-sm text-slate-200">Quality Assured</span>
            </div>
          </div>
        </div>

        {/* Right premium product card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-yellow-400/30 via-purple-500/20 to-blue-500/30 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-slate-100 to-slate-300 p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Featured Product
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-950">
                    Luxury Smart Watch
                  </h2>
                </div>

                <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-yellow-300">
                  -25%
                </div>
              </div>

              {/* Product visual placeholder */}
              <div className="my-10 flex justify-center">
                <div className="relative h-64 w-48 rounded-[3rem] bg-slate-950 p-4 shadow-2xl">
                  <div className="h-full w-full rounded-[2.3rem] border border-yellow-400/40 bg-gradient-to-br from-slate-800 via-slate-950 to-black p-4">
                    <div className="flex h-full flex-col items-center justify-center rounded-[1.8rem] border border-white/10">
                      <Sparkles className="mb-4 text-yellow-400" size={42} />
                      <p className="text-center text-sm font-semibold text-white">
                        Premium Series
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Modern Design
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Starting from</p>
                  <p className="text-3xl font-bold text-slate-950">$129.00</p>
                </div>

                <a
                  href="/products"
                  className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  View Product
                </a>
              </div>
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-6 left-4 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 shadow-xl backdrop-blur-xl">
            <p className="text-sm text-slate-300">Happy Customers</p>
            <p className="mt-1 text-2xl font-bold text-white">12K+</p>
          </div>

          <div className="absolute -right-4 top-8 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 shadow-xl backdrop-blur-xl">
            <p className="text-sm text-slate-300">Rating</p>
            <p className="mt-1 text-2xl font-bold text-yellow-300">4.9★</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero