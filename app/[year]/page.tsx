// app/[year]/page.tsx
import { questionData } from "@/data/questions"
import Image from "next/image"
import { notFound } from "next/navigation"

// In Next.js 15, params is a Promise
export default async function YearPage({
  params,
}: {
  params: Promise<{ year: string }>
}) {
  const { year } = await params // Unwrapping the promise
  const images = questionData[year]

  if (!images) {
    return notFound()
  }

  return (
    <div className="flex flex-col gap-6 p-4 animate-in fade-in duration-500 slide-in-from-bottom-4">
      {images.map((src, index) => (
        <div
          key={index}
          className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          {/* <div className="px-4 py-3 border-b border-gray-50 flex justify-between items-center bg-white">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Question Sheet {index + 1}
            </span>
            <div className="h-2 w-2 rounded-full bg-green-400"></div>
          </div> */}

          <div className="relative w-full">
            <Image
              width={800}
              height={800}
              src={src}
              alt={`Year ${year} - Image ${index + 1}`}
              className="w-full h-auto object-contain bg-gray-50"
              // loading={index < 5 ? "eager" : "lazy"}
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
            />
          </div>

          {/* <div className="px-4 py-3 bg-white flex justify-between items-center">
            <p className="text-xs text-gray-500">Tap and hold to save</p>
            <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
              <Download size={16} />
            </button>
          </div> */}
        </div>
      ))}

      <div className="text-center py-4">
        <p className="text-xs text-gray-300 font-medium uppercase tracking-widest">
          End of {year}
        </p>
      </div>
    </div>
  )
}
