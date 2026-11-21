import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { articles } from "@/data/articles"

export const metadata: Metadata = { title: "Writing, Pradeep Kancharla" }

export default function Writing() {
  return (
    <>
      <Header />
      <main>
        <h1>Writing</h1>
        <ul className="list">
          {articles.map((a) => (
            <li key={a.slug}>
              <div className="row">
                <Link href={`/writing/${a.slug}`}>{a.title}</Link>
                <span className="dim">{a.date}</span>
              </div>
              <p>{a.excerpt}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  )
}
