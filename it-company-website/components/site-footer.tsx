import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, Globe, MapPin } from "lucide-react"
import { company, nav, solutions } from "@/lib/content"

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "X",
    href: "#",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.29l13.32 17.41z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.08 24 18.09 24 12.07z",
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo-mark.png" alt="" width={40} height={40} className="size-10 rounded-md bg-white/95 p-1" />
              <div className="leading-tight">
                <span className="block text-lg font-bold">West Elinor</span>
                <span className="block text-[11px] font-medium uppercase tracking-widest opacity-70">
                  Technologies
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-80">
              We accelerate business productivity and profitability with versatile software development expertise,
              delivered to clients worldwide.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-accent-foreground"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-90">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="opacity-80 transition hover:opacity-100">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-90">Solutions</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {solutions.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <Link href="/solutions" className="opacity-80 transition hover:opacity-100">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-90">Get in Touch</h3>
            <ul className="mt-4 space-y-4 text-sm">
              {company.offices.map((office) => (
                <li key={office.label} className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span className="opacity-80">
                    <span className="block font-medium opacity-100">{office.label}</span>
                    {office.lines.join(", ")}
                  </span>
                </li>
              ))}
              <li>
                <a href={`tel:${company.phone}`} className="flex items-center gap-3 opacity-80 transition hover:opacity-100">
                  <Phone className="size-4 shrink-0 text-accent" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 opacity-80 transition hover:opacity-100">
                  <Mail className="size-4 shrink-0 text-accent" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm opacity-70 md:flex-row">
          <p className="flex items-center gap-2">
            <Globe className="size-4" />
            {company.website}
          </p>
          <p>
            &copy; {company.years}&ndash;{new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
