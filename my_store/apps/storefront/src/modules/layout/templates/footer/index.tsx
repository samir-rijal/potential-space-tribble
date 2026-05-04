import { listCategories } from "@lib/data/categories";
import { listCollections } from "@lib/data/collections";
import { Text, clx } from "@modules/common/components/ui";

import LocalizedClientLink from "@modules/common/components/localized-client-link";
import MedusaCTA from "@modules/layout/components/medusa-cta";
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Headphones,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  });
  const productCategories = await listCategories();

  return (
  <footer className="relative w-full overflow-hidden border-t border-ui-border-base bg-[#050816] text-white">
    {/* Premium background */}
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-500/10 blur-[140px]" />
    </div>

    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />

    <div className="content-container relative z-10 flex w-full flex-col">
      {/* Feature strip */}
      <div className="grid grid-cols-1 gap-4 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-white/[0.08]">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400/10 text-yellow-400">
            <Truck size={22} />
          </div>
          <p className="text-sm font-semibold text-white">Fast Delivery</p>
          <p className="mt-1 text-xs text-slate-400">Quick delivery across Nepal</p>
        </div>

        <div className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-white/[0.08]">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400/10 text-yellow-400">
            <ShieldCheck size={22} />
          </div>
          <p className="text-sm font-semibold text-white">Secure Shopping</p>
          <p className="mt-1 text-xs text-slate-400">Safe and trusted checkout</p>
        </div>

        <div className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-white/[0.08]">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400/10 text-yellow-400">
            <CreditCard size={22} />
          </div>
          <p className="text-sm font-semibold text-white">Easy Payment</p>
          <p className="mt-1 text-xs text-slate-400">Online and cash options</p>
        </div>

        <div className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-white/[0.08]">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400/10 text-yellow-400">
            <RotateCcw size={22} />
          </div>
          <p className="text-sm font-semibold text-white">Easy Returns</p>
          <p className="mt-1 text-xs text-slate-400">Simple return support</p>
        </div>
      </div>

      {/* Main footer */}
      <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand */}
        <div className="lg:col-span-2">
          <LocalizedClientLink href="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-500 text-slate-950 shadow-[0_20px_50px_rgba(245,158,11,0.25)]">
              <Sparkles size={24} />
            </div>

            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              ArgaMart
            </span>
          </LocalizedClientLink>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
            Premium online shopping destination for quality products, trusted
            service, secure checkout, and a modern ecommerce experience.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
            <BadgeCheck size={16} />
            Trusted Premium Marketplace
          </div>

          {/* Contact cards */}
          <div className="mt-8 grid grid-cols-1 gap-3">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <MapPin size={18} className="text-yellow-400" />
              <span>Kathmandu, Nepal</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Phone size={18} className="text-yellow-400" />
              <span>+977 9800000000</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail size={18} className="text-yellow-400" />
              <span>support@argamart.com</span>
            </div>
          </div>
        </div>

        {/* Categories */}
        {productCategories && productCategories?.length > 0 && (
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
              <Sparkles size={15} className="text-yellow-400" />
              Categories
            </h3>

            <ul
              className="grid grid-cols-1 gap-3"
              data-testid="footer-categories"
            >
              {productCategories?.slice(0, 6).map((c) => {
                if (c.parent_category) {
                  return null
                }

                const children =
                  c.category_children?.map((child) => ({
                    name: child.name,
                    handle: child.handle,
                    id: child.id,
                  })) || null

                return (
                  <li
                    className="flex flex-col gap-2 text-sm text-slate-400"
                    key={c.id}
                  >
                    <LocalizedClientLink
                      className={clx(
                        "group inline-flex items-center gap-2 transition hover:text-yellow-400",
                        children && "font-medium text-slate-200"
                      )}
                      href={`/categories/${c.handle}`}
                      data-testid="category-link"
                    >
                      <ArrowRight
                        size={14}
                        className="transition group-hover:translate-x-1"
                      />
                      {c.name}
                    </LocalizedClientLink>

                    {children && (
                      <ul className="ml-4 grid grid-cols-1 gap-2 border-l border-white/10 pl-4">
                        {children.map((child) => (
                          <li key={child.id}>
                            <LocalizedClientLink
                              className="text-sm text-slate-500 transition hover:text-yellow-400"
                              href={`/categories/${child.handle}`}
                              data-testid="category-link"
                            >
                              {child.name}
                            </LocalizedClientLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Collections */}
        {collections && collections.length > 0 && (
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
              <Sparkles size={15} className="text-yellow-400" />
              Collections
            </h3>

            <ul
              className={clx("grid grid-cols-1 gap-3 text-sm text-slate-400", {
                "sm:grid-cols-2 lg:grid-cols-1": (collections?.length || 0) > 3,
              })}
            >
              {collections?.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <LocalizedClientLink
                    className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
                    href={`/collections/${c.handle}`}
                  >
                    <ArrowRight
                      size={14}
                      className="transition group-hover:translate-x-1"
                    />
                    {c.title}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Support */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
            <Headphones size={15} className="text-yellow-400" />
            Support
          </h3>

          <ul className="grid grid-cols-1 gap-3 text-sm text-slate-400">
            <li>
              <LocalizedClientLink
                href="/contact"
                className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
              >
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
                Contact Us
              </LocalizedClientLink>
            </li>

            <li>
              <LocalizedClientLink
                href="/shipping"
                className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
              >
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
                Shipping
              </LocalizedClientLink>
            </li>

            <li>
              <LocalizedClientLink
                href="/returns"
                className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
              >
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
                Returns
              </LocalizedClientLink>
            </li>

            <li>
              <LocalizedClientLink
                href="/privacy-policy"
                className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
              >
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
                Privacy Policy
              </LocalizedClientLink>
            </li>

            <li>
              <LocalizedClientLink
                href="/terms"
                className="group inline-flex items-center gap-2 transition hover:text-yellow-400"
              >
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
                Terms & Conditions
              </LocalizedClientLink>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex w-full flex-col gap-4 border-t border-white/10 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <Text className="txt-compact-small text-slate-500">
          © {new Date().getFullYear()} ArgaMart. All rights reserved.
        </Text>

        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={15} className="text-yellow-400" />
            Secure Checkout
          </span>

          <span className="inline-flex items-center gap-2">
            <BadgeCheck size={15} className="text-yellow-400" />
            Premium Quality
          </span>
        </div>
      </div>
    </div>
  </footer>
)}