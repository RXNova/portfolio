import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Prose } from "@/components/Prose"
import { articles } from "@/data/articles"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return { title: `${article.title}, Pradeep Kancharla`, description: article.excerpt }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const index = articles.findIndex((a) => a.slug === slug)
  if (index < 0) notFound()
  const article = articles[index]
  const next = articles[(index + 1) % articles.length]

  return (
    <>
      <Header />
      <main>
        <article className="article">
          <h1>{article.title}</h1>
          <p className="dim">
            {article.date} · {article.readTime} read
          </p>
          {article.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              <Prose text={s.body} />
            </section>
          ))}
          {article.links.length > 0 && (
            <p className="links">
              {article.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </article>
        <p className="next">
          Next: <Link href={`/writing/${next.slug}`}>{next.title}</Link>
        </p>
      </main>
      <Footer />
    </>
  )
}
