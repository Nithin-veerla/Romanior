import { Text } from "@medusajs/ui"

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="content-container flex flex-col items-center justify-center py-3 md:py-5">
        
        {/* Brand Statement */}
        <div className="text-center max-w-full mb-5 px-4">
          <Text className="font-serif text-xs md:text-sm leading-relaxed text-gray-300">
            ROMANOIR moves in silence, defined by presence. Each piece is crafted with intention, refined, restrained, and quietly powerful. There is no excess, only essence. Not made to be seen everywhere, but remembered everywhere.
          </Text>
        </div>

        {/* Social Media Icons (Inline SVGs) */}
        <div className="flex items-center gap-x-6 mb-5">
          {/* Facebook Icon */}
          <a
            href="https://facebook.com/romanoir" // Replace with actual URL
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
            </svg>
          </a>

          {/* Instagram Icon */}
          <a
            href="https://instagram.com/romanoir" // Replace with actual URL
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200"
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-gray-800 pt-1 text-center">
          <Text className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} ROMANOIR. All rights reserved.
          </Text>
        </div>
      </div>
    </footer>
  )
}