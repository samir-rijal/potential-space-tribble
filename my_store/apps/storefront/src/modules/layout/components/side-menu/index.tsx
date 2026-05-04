"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import { Fragment } from "react"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"


const SideMenuItems = {
  Home: "/",
  Store: "/store",
  Account: "/account",
  Cart: "/cart",
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
  <div className="h-full">
  <div className="flex h-full items-center">
    <Popover className="flex h-full">
      {({ open, close }) => (
        <>
          <div className="relative flex h-full">
            <Popover.Button
              data-testid="nav-menu-button"
              className="group relative flex h-full items-center text-sm font-semibold tracking-[0.18em] text-slate-700 transition hover:text-slate-950 focus:outline-none"
            >
              MENU
              <span className="absolute -bottom-px left-0 h-px w-0 bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-300 group-hover:w-full" />
            </Popover.Button>
          </div>

          {open && (
            <div
              className="fixed inset-0 z-[50] bg-slate-950/50 backdrop-blur-sm"
              onClick={close}
              data-testid="side-menu-backdrop"
            />
          )}

          <Transition
            show={open}
            as={Fragment}
            enter="transition ease-out duration-300"
            enterFrom="-translate-x-full opacity-0"
            enterTo="translate-x-0 opacity-100"
            leave="transition ease-in duration-200"
            leaveFrom="translate-x-0 opacity-100"
            leaveTo="-translate-x-full opacity-0"
          >
            <PopoverPanel className="fixed left-0 top-0 z-[51] h-screen w-full max-w-md text-white">
              <div
                data-testid="nav-menu-popup"
                className="relative flex h-full flex-col overflow-hidden border-r border-white/10 bg-[#050816] p-8 shadow-2xl"
              >
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-yellow-400/10 blur-[120px]" />
                  <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <LocalizedClientLink
                      href="/"
                      onClick={close}
                      className="text-2xl font-black tracking-tight text-white"
                    >
                      Argha
                      <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
                        Mart
                      </span>
                    </LocalizedClientLink>

                    <button
                      data-testid="close-menu-button"
                      onClick={close}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white transition hover:bg-white hover:text-slate-950"
                    >
                      <XMark />
                    </button>
                  </div>

                  <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">
                    Premium shopping experience for quality products and trusted
                    service.
                  </p>

                  <ul className="mt-14 flex flex-col">
                    {Object.entries(SideMenuItems).map(([name, href], index) => (
                      <li key={name}>
                        <LocalizedClientLink
                          href={href}
                          className="group flex items-center justify-between border-b border-white/10 py-5 text-3xl font-semibold tracking-tight text-slate-100 transition hover:border-yellow-400/40 hover:text-yellow-300"
                          onClick={close}
                          data-testid={`${name.toLowerCase()}-link`}
                        >
                          <span className="flex items-center gap-5">
                            <span className="text-xs font-bold tracking-widest text-slate-600">
                              0{index + 1}
                            </span>
                            {name}
                          </span>

                          <span className="text-xl text-yellow-400 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                            →
                          </span>
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-5">
                    {!!locales?.length && (
                      <div
                        className="flex items-center justify-between border-t border-white/10 pt-6 text-sm text-slate-300"
                        onMouseEnter={languageToggleState.open}
                        onMouseLeave={languageToggleState.close}
                      >
                        <LanguageSelect
                          toggleState={languageToggleState}
                          locales={locales}
                          currentLocale={currentLocale}
                        />

                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            languageToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                      <Text className="txt-compact-small text-slate-500">
                        © {new Date().getFullYear()} ArghaMart
                      </Text>

                      <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-300">
                        Premium
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  </div>
</div>
  )
}

export default SideMenu
