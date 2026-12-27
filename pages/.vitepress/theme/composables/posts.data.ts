import type { MarkdownRenderer } from "vitepress"
import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import { formatDistance } from "date-fns"
import { createMarkdownRenderer } from "vitepress"
import useBlogFile from "./useBlogFile"

let md: MarkdownRenderer
const { folderDir, readFrontMatter } = useBlogFile()

const dir = folderDir("posts")

export interface Post {
  id: string
  title: string
  author: string
  href: string
  date: {
    time: number
    string: string
    since: string
  }
  intro: string | undefined
  excerpt: string | undefined
  data: Record<string, any>
}

declare const data: Post[]
export { data }

async function load(): Promise<Post[]>
async function load() {
  md = md || (await createMarkdownRenderer(process.cwd()))
  // The content/posts/ folder is optional; an empty listing keeps the build
  // (and the dormant blog components) working when the section is absent.
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    // Skip index.md (a section listing page) and any non-post file;
    // only dated post entries live here.
    .filter(file => file.endsWith(".md") && file !== "index.md")
    .map(file => getPost(file, dir))
    .sort((a, b) => b.date.time - a.date.time)
}

export default {
  watch: path.join(dir, "*.md"),
  load,
}

const cache = new Map()

function getPost(file: string, postDir: string): Post {
  const fullPath = path.join(postDir, file)
  const timestamp = fs.statSync(fullPath).mtimeMs

  const { data, excerpt } = readFrontMatter(file, postDir, cache)

  const post: Post = {
    id: file.replace(/\.md$/, ""),
    title: data.title,
    author: data.author ? data.author : "Unknown",
    href: `/posts/${file.replace(/\.md$/, "")}`,
    date: formatDate(data.date),
    intro: data.intro,
    excerpt: excerpt && md.render(excerpt),
    data,
  }

  cache.set(fullPath, {
    timestamp,
    post,
  })
  return post
}

function formatDate(date: string | Date): Post["date"] {
  if (!(date instanceof Date)) date = new Date(date)

  date.setUTCHours(12)

  return {
    time: +date,
    string: date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    since: formatDistance(date, new Date(), { addSuffix: true }),
  }
}
