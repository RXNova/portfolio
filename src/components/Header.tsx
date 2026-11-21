import Link from "next/link"
import { person } from "@/data/site"

export function Header() {
  return (
    <header className="header">
      <Link href="/">{person.name}</Link>
      <nav>
        <Link href="/#work">Projects</Link>
        <Link href="/writing">Writing</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  )
}
