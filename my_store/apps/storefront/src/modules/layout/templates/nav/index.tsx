import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { Search, User, ShoppingBag, Sparkles } from "lucide-react"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
   <div className="sticky top-0 inset-x-0 z-50 group">
  <header className="relative h-20 mx-auto border-b border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm duration-200">
    {/* Premium subtle top glow */}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent" />

    <nav className="content-container flex h-full w-full items-center justify-between text-sm text-slate-600">
      {/* Left */}
      <div className="flex h-full flex-1 basis-0 items-center">
        <div className="flex h-full items-center">
          <SideMenu
            regions={regions}
            locales={locales}
            currentLocale={currentLocale}
          />
        </div>

        <div className="ml-6 hidden items-center gap-8 lg:flex">
          <LocalizedClientLink
            href="/store"
            className="font-medium transition hover:text-slate-950"
          >
            Store
          </LocalizedClientLink>

          <LocalizedClientLink
            href="/collections"
            className="font-medium transition hover:text-slate-950"
          >
            Collections
          </LocalizedClientLink>

          <LocalizedClientLink
            href="/categories"
            className="font-medium transition hover:text-slate-950"
          >
            Categories
          </LocalizedClientLink>
        </div>
      </div>

      {/* Center Logo */}
      <div className="hidden md:flex lg:flex h-full items-center">
        <LocalizedClientLink
          href="/"
          className="group/logo flex items-center gap-3"
          data-testid="nav-store-link"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-500 text-slate-950 shadow-[0_12px_35px_rgba(245,158,11,0.25)] transition group-hover/logo:scale-105">
            <Sparkles size={20} />
          </div>

          <span className="text-2xl font-black tracking-tight text-slate-950">
            Argha
            <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Mart
            </span>
          </span>
        </LocalizedClientLink>
      </div>

      {/* Right */}
      <div className="flex h-full flex-1 basis-0 items-center justify-end gap-3">
        <div className="hidden sm:flex">
          <LocalizedClientLink
            className="flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 font-medium text-slate-700 shadow-sm transition hover:border-yellow-400/50 hover:text-slate-950"
            href="/account"
            data-testid="nav-account-link"
          >
            <User size={17} />
            Account
          </LocalizedClientLink>
        </div>

        <Suspense
          fallback={
            <LocalizedClientLink
              className="flex h-10 items-center gap-2 rounded-full bg-slate-950 px-4 font-semibold text-white shadow-sm transition hover:bg-slate-800"
              href="/cart"
              data-testid="nav-cart-link"
            >
              <ShoppingBag size={17} />
              Cart (0)
            </LocalizedClientLink>
          }
        >
          <div className="[&_a]:flex [&_a]:h-10 [&_a]:items-center [&_a]:gap-2 [&_a]:rounded-full [&_a]:bg-slate-950 [&_a]:px-4 [&_a]:font-semibold [&_a]:text-white [&_a]:shadow-sm [&_a]:transition [&_a:hover]:bg-slate-800">
            <CartButton />
          </div>
        </Suspense>
      </div>
    </nav>
  </header>
</div>
  )
}
