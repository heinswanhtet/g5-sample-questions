// app/page.tsx
import Link from "next/link"
import { years } from "@/data/questions"
import { ArrowRight, BookOpen } from "lucide-react"

export default function Home() {
  return (
    <div className="px-5 py-8 flex flex-col items-center min-h-[80vh] justify-center">
      <div className="bg-white p-6 rounded-3xl shadow-lg shadow-gray-100 border border-gray-100 mb-8 transform hover:scale-105 transition-transform duration-300">
        <BookOpen size={48} className="text-blue-600" />
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
        G5 ခရိုင်မေးခွန်းများ
      </h2>
      <p className="text-gray-500 mb-10 text-center text-sm max-w-[250px] leading-relaxed">
        G5 ခရိုင်မေးခွန်းစာအုပ်များ (2022 မှ 2025 ထိ) ကို လွယ်ကူစွာ
        လေ့လာနိုင်ပါပြီ။
      </p>

      <div className="w-full space-y-3">
        {years.map((year) => (
          <Link
            key={year}
            href={`/${year}`}
            className="group flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:border-blue-500 hover:shadow-md transition-all duration-200"
          >
            <span className="font-semibold text-gray-700 group-hover:text-blue-600">
              {year} စာအုပ်
            </span>
            <ArrowRight
              size={18}
              className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
