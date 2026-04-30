"use client"

import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"

const CartDropdown = ({
  cart: cartState,
}: {
  cart?: HttpTypes.StoreCart | null
}) => {
  const [activeTimer, setActiveTimer] = useState<NodeJS.Timer | undefined>(undefined)
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)

  const open = () => setCartDropdownOpen(true)
  const close = () => setCartDropdownOpen(false)

  const totalItems =
    cartState?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  const subtotal = cartState?.subtotal ?? 0
  const itemRef = useRef<number>(totalItems || 0)

  const timedOpen = () => {
    open()
    const timer = setTimeout(close, 5000)
    setActiveTimer(timer)
  }

  const openAndCancel = () => {
    if (activeTimer) clearTimeout(activeTimer)
    open()
  }

  useEffect(() => {
    return () => { if (activeTimer) clearTimeout(activeTimer) }
  }, [activeTimer])

  const pathname = usePathname()

  useEffect(() => {
    if (itemRef.current !== totalItems && !pathname.includes("/cart")) {
      timedOpen()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalItems, itemRef.current])

  return (
    <div
      className="h-full z-50"
      onMouseEnter={openAndCancel}
      onMouseLeave={close}
    >
      <Popover className="relative h-full">
        <PopoverButton className="h-full focus:outline-none">
          <LocalizedClientLink
            className="group flex items-center text-stone-600 transition-colors duration-300"
            href="/cart"
            data-testid="nav-cart-link"
          >
            {/* Minimal bag icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="9" width="14" height="12" />
              <path d="M9 12V7a3 3 0 0 1 6 0v5" />
            </svg>
            {totalItems > 0 && (
              <span
                className="flex items-center justify-center w-4 h-4 rounded-full bg-stone-800 text-white text-[9px] font-light tracking-wider"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {totalItems}
              </span>
            )}
          </LocalizedClientLink>
        </PopoverButton>

        <Transition
          show={cartDropdownOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-2"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-2"
        >
          <PopoverPanel
            static
            className="hidden small:block absolute top-[calc(100%+12px)] right-0 bg-[#FAFAF8] border border-stone-200 shadow-[0_8px_40px_rgba(0,0,0,0.10)] w-[400px] text-stone-700"
            data-testid="nav-cart-dropdown"
          >
            {/* Top gradient rule */}
            <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />

            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-stone-100">
              <h3
                className="text-[10px] tracking-[0.3em] uppercase text-stone-400 font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Your Selection
              </h3>
              {totalItems > 0 && (
                <span
                  className="text-[10px] tracking-[0.15em] text-stone-400 font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {totalItems} {totalItems === 1 ? "piece" : "pieces"}
                </span>
              )}
            </div>

            {cartState && cartState.items?.length ? (
              <>
                <div className="overflow-y-scroll max-h-[360px] no-scrollbar">
                  {cartState.items
                    .sort((a, b) =>
                      (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                    )
                    .map((item, idx) => (
                      <div
                        key={item.id}
                        className={`grid grid-cols-[88px_1fr] gap-x-4 px-6 py-4 ${
                          idx !== 0 ? "border-t border-stone-100" : ""
                        }`}
                        data-testid="cart-item"
                      >
                        {/* Thumbnail */}
                        <LocalizedClientLink
                          href={`/products/${item.product_handle}`}
                          className="block overflow-hidden bg-stone-100"
                          style={{ aspectRatio: "1/1" }}
                        >
                          <Thumbnail
                            thumbnail={item.thumbnail}
                            images={item.variant?.product?.images}
                            size="square"
                          />
                        </LocalizedClientLink>

                        {/* Details */}
                        <div className="flex flex-col justify-between py-0.5">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <LocalizedClientLink
                                href={`/products/${item.product_handle}`}
                                data-testid="product-link"
                                className="text-xs font-light text-stone-800 hover:text-stone-500 transition-colors duration-200 leading-snug tracking-wide line-clamp-2"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                              >
                                {item.title}
                              </LocalizedClientLink>
                              <div className="shrink-0">
                                <LineItemPrice
                                  item={item}
                                  style="tight"
                                  currencyCode={cartState.currency_code}
                                />
                              </div>
                            </div>

                            <div className="mt-1 space-y-0.5">
                              <LineItemOptions
                                variant={item.variant}
                                data-testid="cart-item-variant"
                                data-value={item.variant}
                              />
                              <span
                                className="text-[10px] tracking-[0.1em] text-stone-400 font-light"
                                data-testid="cart-item-quantity"
                                data-value={item.quantity}
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                              >
                                Qty {item.quantity}
                              </span>
                            </div>
                          </div>

                          <DeleteButton
                            id={item.id}
                            className="mt-2 text-[9px] tracking-[0.2em] uppercase text-stone-300 hover:text-stone-600 transition-colors duration-200 font-light w-fit border-b border-transparent hover:border-stone-400"
                            data-testid="cart-item-remove-button"
                          >
                            Remove
                          </DeleteButton>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="border-t border-stone-200 px-6 py-4 space-y-4 bg-[#F7F6F3]">
                  <div className="flex items-baseline justify-between">
                    <span
                      className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-light"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Subtotal
                      <span className="ml-1 normal-case tracking-normal text-stone-300">(excl. tax)</span>
                    </span>
                    <span
                      className="text-sm font-light text-stone-800 tracking-wider"
                      data-testid="cart-subtotal"
                      data-value={subtotal}
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {convertToLocale({
                        amount: subtotal,
                        currency_code: cartState.currency_code,
                      })}
                    </span>
                  </div>

                  <LocalizedClientLink href="/cart" passHref>
                    <button
                      className="w-full py-3 border border-stone-800 bg-transparent text-stone-800 text-[10px] tracking-[0.3em] uppercase font-light hover:bg-stone-800 hover:text-white transition-all duration-300"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      data-testid="go-to-cart-button"
                    >
                      View Bag
                    </button>
                  </LocalizedClientLink>
                </div>
              </>
            ) : (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-16 px-6 gap-4">
                <div className="w-8 h-px bg-stone-300" />
                <p
                  className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-light text-center"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Your bag is empty
                </p>
                <div className="w-8 h-px bg-stone-300" />
                <LocalizedClientLink href="/store">
                  <button
                    onClick={close}
                    className="mt-2 text-[9px] tracking-[0.3em] uppercase text-stone-500 border-b border-stone-300 hover:text-stone-900 hover:border-stone-700 transition-all duration-300 pb-px font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Explore the collection
                  </button>
                </LocalizedClientLink>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    </div>
  )
}

export default CartDropdown