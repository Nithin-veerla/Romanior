"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { Fragment } from "react"
import { useParams } from "next/navigation"
import { signout } from "@lib/data/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function AccountDropdown({ customer }: { customer: any }) {
  const params = useParams()
  const countryCode = params.countryCode as string

  const handleSignOut = async () => {
    await signout(countryCode)
  }

  if (!customer) {
    return (
      <LocalizedClientLink
        className="text-[10px] tracking-[0.2em] uppercase text-stone-500 hover:text-stone-900 transition-all duration-300 font-light border-b border-transparent hover:border-stone-400 pb-px font-style"
        href="/account"
        data-testid="nav-account-link"
      >
        Sign In
      </LocalizedClientLink>
    )
  }

  return (
    <Popover className="relative flex h-full items-center">
      {({ open, close }) => (
        <>
          <Popover.Button
              className="focus:outline-none flex items-center justify-center text-black transition-colors duration-300 group translate-y-[1px]"
              data-testid="nav-account-link"
            >
              {/* Minimal monogram / person icon */}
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
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="9.5" r="3.5" />
              <path d="M5.3 19c.3-3.4 3.2-6 6.7-6s6.4 2.6 6.7 6" />
            </svg>
          </Popover.Button>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-2"
          >
            <PopoverPanel className="absolute right-0 top-full mt-3 w-48 bg-[#FAFAF8] border border-stone-200 shadow-[0_8px_32px_rgba(0,0,0,0.08)] z-50 overflow-hidden">
              {/* Top rule */}
              <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />

              <div className="py-2 flex flex-col">
                {/* Customer greeting */}
                <div className="px-5 py-3 border-b border-stone-100">
                  <p
                  className="text-[10px] tracking-[0.15em] uppercase text-stone-400 font-light font-style"
                >
                    Welcome back
                  </p>
                  <p
                    className="text-xs text-stone-700 font-light mt-0.5 truncate font-style"
                  >
                    {customer.first_name || customer.email}
                  </p>
                </div>

                <LocalizedClientLink
                  href="/account"
                  className="px-5 py-2.5 text-[10px] tracking-[0.15em] uppercase text-stone-900 hover:text-stone-900  transition-all duration-200 font-light font-style"
                  onClick={close}
                >
                  My Account
                </LocalizedClientLink>

                <button
                  onClick={() => { handleSignOut(); close() }}
                  className="px-5 py-2.5 text-[10px] tracking-[0.15em] uppercase text-stone-900 hover:text-stone-900 hover:bg-stone-50 text-left w-full border-t border-stone-100 transition-all duration-200 font-light font-style"
                >
                  Sign Out
                </button>
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  )
}