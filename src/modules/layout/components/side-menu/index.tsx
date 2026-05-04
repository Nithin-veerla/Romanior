"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark, ArrowLeftMini } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment, useState } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"

const MENU_STRUCTURE = [
  {
    name: "New_Collections",
    href: "/collections/new_collections",
    type: "link",
  },
  {
    name: "Support",
    type: "submenu",
    items: [
      { name: "Contact Us", href: "/contact-us" },
      { name: "Shipping", href: "/shipping" },
      { name: "Refund/Exchange", href: "/refund-exchange" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "terms-of-service" },
    ],
  },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null) // Track which submenu is open

  return (
    <div className="h-full">
      <div className="flex items-center h-full ">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  className="p-2 hover:bg-gray-100 rounded-md text-black focus:outline-none"
                  aria-label="Open menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/50 pointer-events-auto transition-opacity duration-300 ease-in-out"
                  onClick={close}
                  
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-in-out duration-300 transform"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <PopoverPanel className="fixed right-0 top-0 w-full md:w-[400px] h-screen z-[51] text-sm text-black outline-none">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-white justify-between p-4"
                  >
                    {/* Header */}
                    <div>
                      <div className="flex justify-between items-center" id="xmark">
                        <div>
                          <h1 className="text-xl md:text-3xl font-light uppercase tracking-[0.1em] font-style text-stone-900 leading-none">ROMANOIR</h1>
                        </div>
                        <button data-testid="close-menu-button" onClick={close} className="text-stone-400 hover:text-stone-900 transition-colors">
                          <XMark className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Menu Content */}
                      <ul className="flex flex-col gap-y-4 md:gap-y-10 mt-10 md:mt-16">
                        {activeSubmenu ? (
                          <>
                            <li>
                              <button
                                onClick={() => setActiveSubmenu(null)}
                                className="flex items-center gap-2 text-lg lg:text-xl leading-10 hover:text-ui-fg-disabled"
                              >
                                <ArrowLeftMini />
                                Back
                              </button>
                            </li>
                            {MENU_STRUCTURE.find(m => m.name === activeSubmenu)?.items?.map((item) => (
                              <li key={item.name}>
                                <LocalizedClientLink
                                  href={item.href}
                                  className="text-lg lg:text-xl leading-10 hover:text-ui-fg-disabled pl-6"
                                  onClick={close}
                                >
                                  {item.name}
                                </LocalizedClientLink>
                              </li>
                            ))}
                          </>
                        ) : (
                          // Show Main Menu
                          MENU_STRUCTURE.map((item) => {
                            if (item.type === "link") {
                              return (
                                <li key={item.name}>
                                  <LocalizedClientLink
                                    href={item.href as string}
                                    className="text-lg lg:text-xl leading-10 hover:text-ui-fg-disabled"
                                    onClick={close}
                                  >
                                    {item.name.replace('_', ' ')}
                                  </LocalizedClientLink>
                                </li>
                              )
                            } else if (item.type === "submenu") {
                              return (
                                <li key={item.name}>
                                  <button
                                    onClick={() => setActiveSubmenu(item.name)}
                                    className="w-full flex justify-between items-center text-lg lg:text-xl leading-10 hover:text-ui-fg-disabled"
                                  >
                                    <span>{item.name}</span>
                                    <ArrowRightMini />
                                  </button>
                                </li>
                              )
                            }
                            return null
                          })
                        )}
                      </ul>
                    </div>

                    {/* Footer: Language, Country, Copyright */}
                    <div className="flex flex-col gap-y-6">
                      {!!locales?.length && (
                        <div
                          className="flex justify-between"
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
                      <div
                        className="flex justify-between"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="flex justify-between txt-compact-small">
                        © {new Date().getFullYear()} ROMANOIR. All rights reserved.
                      </Text>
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
