// data/questions.ts

export type YearData = {
  [key: string]: string[]
}
const FILE_URL = process.env.FILE_URL

function getFileUrlList({
  start,
  end,
  path,
  extension,
}: {
  start?: number
  end: number
  path: string
  extension?: string
}) {
  start = start ?? 1
  extension = extension ?? "jpeg"
  const list = []

  for (let i = start; i < end + 1; i++) {
    list.push(`${FILE_URL}/${path}/${i}.${extension}`)
  }

  return list
}

export const questionData: YearData = {
  "2025": getFileUrlList({ path: "2025", end: 30 }),
  "2024": getFileUrlList({ path: "2024", end: 51 }),
  "2023": getFileUrlList({ path: "2023", end: 47 }),
  "2022": getFileUrlList({ path: "2022", end: 29 }),
}

// Automatically sort years latest first
export const years = Object.keys(questionData).sort((a, b) =>
  b.localeCompare(a),
)
