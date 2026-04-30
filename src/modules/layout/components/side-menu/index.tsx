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
                  className="p-2 hover:bg-gray-100 rounded-md text-stone-600"
                  aria-label="Open menu"
                >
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
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="14" y2="12"></line>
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
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100 backdrop-blur-2xl"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 backdrop-blur-2xl"
                leaveTo="opacity-0"
              >
                <PopoverPanel className="flex flex-col absolute w-full md:w-1/2 lg:w-1/3 h-screen z-[51] inset-x-0 text-sm text-black ">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-white justify-between p-6"
                  >
                    {/* Header */}
                    <div>
                      <div className="flex justify-between items-center" id="xmark">
                        <h1 className="text-3xl font-serif">ROMANOIR</h1>
                        <button data-testid="close-menu-button" onClick={close}>
                          <XMark />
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