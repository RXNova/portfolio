export const person = {
  name: "Pradeep Kancharla",
  city: "Berlin, Germany",
  email: "pradeepkancharla93@gmail.com",
  github: "https://github.com/RXNova",
  linkedin: "https://linkedin.com/in/pradeepkancharla",
}

export interface Project {
  slug: string
  name: string
  kind: string
  year: string
  description: string
  links: { label: string; href: string }[]
}

/** The work index on the home page, newest and most finished first. */
export const projects: Project[] = [
  {
    slug: "liveview",
    name: "LiveView",
    kind: "Apple TV app",
    year: "2026",
    description:
      "Your iPhone or iPad camera, live and full screen on Apple TV. Zoom, Center Stage, reactions and video effects from the remote; nothing is recorded.",
    links: [{ label: "Code", href: "https://github.com/RXNova/LiveView" }],
  },
  {
    slug: "retro14",
    name: "Retro14",
    kind: "Web app",
    year: "2026",
    description:
      "Real-time retro boards. Cards are drafted privately and published when you choose, so the loudest person doesn’t set the tone. Voting, grouping and PDF export; no account needed to join.",
    links: [
      { label: "retro14.com", href: "https://retro14.com" },
      { label: "Code", href: "https://github.com/RXNova/retro14" },
    ],
  },
  {
    slug: "changedeck",
    name: "Changedeck",
    kind: "VS Code extension",
    year: "2026",
    description:
      "JetBrains-style changelists for Git in VS Code. Split one file’s changes across lists, commit only what you ticked, and shelve the rest for later.",
    links: [{ label: "Code", href: "https://github.com/RXNova/changedeck" }],
  },
  {
    slug: "pdf-toolkit",
    name: "PDF Toolkit",
    kind: "Browser tools",
    year: "2026",
    description:
      "Seventeen PDF tools that run entirely in your browser: merge, split, compress, watermark and more. Your files never leave your machine.",
    links: [
      { label: "pdfkit.rxnova.dev", href: "https://pdfkit.rxnova.dev" },
      { label: "Code", href: "https://github.com/RXNova/pdf-toolkit" },
    ],
  },
  {
    slug: "corelasso",
    name: "CoreLasso",
    kind: "macOS app",
    year: "2026",
    description:
      "A native container manager for Apple’s container runtime, with a companion CLI that runs Compose-style stacks.",
    links: [{ label: "Code", href: "https://github.com/RXNova/CoreLasso" }],
  },
  {
    slug: "swift-cull",
    name: "Swift Cull",
    kind: "macOS app",
    year: "2025",
    description:
      "Keyboard-first photo culling. Rate, colour-tag and filter a whole shoot without touching the mouse, then export the keepers.",
    links: [{ label: "Code", href: "https://github.com/RXNova/swift-cull-mac" }],
  },
  {
    slug: "folder-diff",
    name: "Folder Diff",
    kind: "macOS app",
    year: "2025",
    description:
      "Compare and sync two folders side by side, with content checks by SHA-256 and sync, split and unified views.",
    links: [{ label: "Code", href: "https://github.com/RXNova/interactive-folder-diff-swift" }],
  },
  {
    slug: "sneaky-little-button",
    name: "Sneaky Little Button",
    kind: "Chrome extension",
    year: "2026",
    description:
      "Uses Chrome’s on-device Gemini Nano to find the unsubscribe link buried in an email and put it where you can see it.",
    links: [{ label: "Code", href: "https://github.com/RXNova/sneaky-little-button" }],
  },
  {
    slug: "keep-disk-alive",
    name: "Keep Disk Alive",
    kind: "macOS menu bar app",
    year: "2026",
    description:
      "Stops external drives from spinning down mid-edit, with periodic writes or power settings, from the menu bar.",
    links: [{ label: "Code", href: "https://github.com/RXNova/keep-disk-alive-mac" }],
  },
]

/** Smaller tools, listed as text. */
export const smaller = [
  {
    name: "gitid",
    what: "Switches your git identity and SSH key when you cd into a folder, like nvm for git.",
    href: "https://github.com/RXNova/homebrew-gitid",
  },
  {
    name: "ToggleFlow",
    what: "Self-hosted feature flags with targeting rules and real-time updates, in one container.",
    href: "https://toggleflow.io",
  },
  {
    name: "EZ-Mac",
    what: "Brightness and resolution for external monitors over DDC/CI.",
    href: "https://github.com/RXNova/ez-mac",
  },
  {
    name: "Berlin Commute",
    what: "An always-on BVG departures board with live delays, for a screen by the door.",
    href: "https://github.com/RXNova/berlin-commute-dashboard",
  },
]
