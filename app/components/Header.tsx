// app/components/Header.tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { years } from "@/data/questions"
import { Library } from "lucide-react"

export default function Header() {
  const pathname = usePathname()
  const currentYear = pathname.split("/")[1] // Get '2025' from '/2025'

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-md mx-auto">
        {/* Top Bar */}
        <div className="px-4 py-3 mb-1 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-800">
            <Library size={20} className="text-blue-600" />
            <h1 className="font-bold tracking-tight">G5 ခရိုင်မေးခွန်းများ</h1>
          </Link>
          {/* {currentYear ? (
            <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded-md text-gray-500">
              {currentYear}
            </span>
          ) : (
            <></>
          )} */}
        </div>

        {/* Horizontal Scroll Menu */}
        <nav className="flex space-x-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {years.map((year) => {
            const isActive = currentYear === year
            return (
              <Link
                key={year}
                href={`/${year}`}
                replace // Replaces history so back button works better
                className={`
                  shrink-0 px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }
                `}
              >
                {year}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
