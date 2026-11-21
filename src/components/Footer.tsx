import { person } from "@/data/site"

export function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {person.name}
    </footer>
  )
}
