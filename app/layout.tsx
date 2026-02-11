// app/layout.tsx
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import { ExternalLink } from "lucide-react" // Nice icon for your portfolio

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "G5 ခရိုင်မေးခွန်းများ",
  description: "G5 ခရိုင်မေးခွန်းစာအုပ်များကို လွယ်ကူစွာ လေ့လာနိုင်ပါပြီ။",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-gray-50 flex flex-col`}
      >
        <Header />

        {/* flex-grow ensures the footer stays at the bottom even on short pages */}
        <main className="max-w-md mx-auto pb-2 w-full grow">{children}</main>

        {/* Your Portfolio Footer */}
        <footer className="max-w-md mx-auto w-full pb-4 px-4 text-center">
          <div className="h-px w-12 bg-gray-200 mx-auto mb-6"></div>
          <a
            href="https://railgunluffy.netlify.app" // <-- Replace with your link
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 group"
          >
            <span className="text-sm text-gray-400 group-hover:text-gray-600 transition-colors">
              Developed by
              <span className="font-bold text-gray-500 group-hover:text-blue-600 ml-1 transition-colors">
                Hein Swan Htet
              </span>
            </span>
            <ExternalLink
              size={14}
              className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </a>
        </footer>
      </body>
    </html>
  )
}
