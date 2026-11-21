import Link from "next/link"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { articles } from "@/data/articles"
import { person, projects, smaller } from "@/data/site"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="intro">
          <h1>{person.name}</h1>
          <p>
            Software engineer in Berlin, turning complex domains into software that works. Telecom,
            petrochemicals, real estate and fintech at work; utility tools and mini games for fun.
          </p>
          <a className="button" href={`mailto:${person.email}?subject=${encodeURIComponent("Hiring enquiry")}`}>
            Hire me
          </a>
        </section>

        <section id="work">
          <h2>Projects</h2>
          <ul className="list">
            {projects.map((p) => (
              <li key={p.slug}>
                <div className="row">
                  <a href={p.links[0].href}>{p.name}</a>
                  <span className="dim">
                    {p.kind}, {p.year}
                  </span>
                </div>
                <p>{p.description}</p>
                <p className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </p>
              </li>
            ))}
            {smaller.map((s) => (
              <li key={s.name}>
                <div className="row">
                  <a href={s.href}>{s.name}</a>
                </div>
                <p>{s.what}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing">
          <h2>Writing</h2>
          <ul className="list">
            {articles.map((a) => (
              <li key={a.slug} className="row">
                <Link href={`/writing/${a.slug}`}>{a.title}</Link>
                <span className="dim">{a.date}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
          <p className="links">
            <a href={person.github}>GitHub</a>
            <a href={person.linkedin}>LinkedIn</a>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
