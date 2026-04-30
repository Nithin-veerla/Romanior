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

        <nav className="relative content-container flex items-center justify-between w-full h-[60px]">

          {/* Left: Hamburger menu */}
          <div className="flex-1 basis-0 h-full flex items-center">
            <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
          </div>

          {/* Center: Brand */}
          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="group flex flex-col items-center gap-0.5"
              data-testid="nav-store-link"
            >
              <span
                className="text-[18px] md:text-3xl tracking-[0.45em] font-light text-stone-800 uppercase "
                style={{ fontFamily: "'Cormorant Garamond', 'Didot', 'Georgia', serif", letterSpacing: "0.32em" }}
              >
                ROMANOIR
              </span>
              <span className="block w-16 h-px bg-stone-300 transition-all duration-500 group-hover:w-12 group-hover:bg-stone-400" />
            </LocalizedClientLink>
          </div>

          {/* Right: Account + Cart */}
          <div className="flex items-center gap-x-5 h-full flex-1 basis-0 justify-end">
            <AccountDropdown customer={customer} />
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="text-stone-500 hover:text-stone-800 transition-colors text-xs tracking-widest uppercase"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>

        </nav>
      </header>

      {/* Bottom accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-stone-300/60 to-transparent" />
    </div>
  )
}