import { Suspense } from "react"
import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"
import { retrieveCustomer } from "@lib/data/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import AccountDropdown from "@modules/layout/components/account-dropdown"

export default async function Nav() {
  const [regions, locales, currentLocale, customer] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    retrieveCustomer().catch(() => null),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      {/* Top accent bar */}
      <div className=" bg-gradient-to-r from-transparent via-stone-400 to-transparent" />

      <header className="relative bg-[#FAFAF8] border-b border-stone-200/80">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.6)_0%,_transparent_70%)] pointer-events-none" />

        <nav className="relative content-container flex items-center justify-between w-full h-[52px]">

          {/* Left: Brand */}
          <div className="flex-1 basis-0 h-full flex items-center">
            <LocalizedClientLink
              href="/"
              className="group flex flex-col items-start"
              data-testid="nav-store-link"
            >
              <span
                className="text-[22px] md:text-3xl font-light tracking-[0.1em] text-black uppercase font-style"
              >
                ROMANOIR
              </span>
            </LocalizedClientLink>
          </div>

          {/* Center: Empty for layout balance */}
          <div className="flex items-center h-full">
          </div>

          {/* Right: Account + Cart + Menu */}
          <div className="flex items-center gap-x-4 md:gap-x-7 h-full flex-1 basis-0 justify-end text-black">
            <AccountDropdown customer={customer} />
            
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="text-black hover:text-stone-800 transition-colors text-xs tracking-widest uppercase"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>

            <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
          </div>

        </nav>
      </header>

      {/* Bottom accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-stone-300/60 to-transparent" />
    </div>
  )
} 