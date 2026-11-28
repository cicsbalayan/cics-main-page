import { navLinks, college, collab, programs, site, links } from "@/data"
import Image from "next/image"
import {
  RiFacebookCircleLine,
  RiGithubLine,
  RiMailLine,
  RiMapPin2Line,
} from "@remixicon/react"

export function Footer() {
  return (
    <footer className="pointer-events-auto relative z-10 bg-background pb-16 lg:pb-0">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary-2/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:pb-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.1fr_1.5fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/cics_logo-removebg.png"
                alt={`${college.shortName} logo`}
                width={36}
                height={36}
                className="size-9 object-contain [filter:drop-shadow(0_0_8px_color-mix(in_oklch,var(--primary)_50%,transparent))]"
              />
              <span className="text-sm font-semibold [font-stretch:115%]">
                {college.shortName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.footer.description}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {collab.credit}{" "}
              {collab.href ? (
                <a
                  href={collab.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-amber hover:underline"
                >
                  {collab.name}
                </a>
              ) : (
                <span className="font-medium text-amber">{collab.name}</span>
              )}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={college.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <RiFacebookCircleLine />
              </a>
              <a
                href={college.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <RiGithubLine />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">{site.footer.navigate}</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">{site.footer.programs}</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {programs.map((program) => (
                <li key={program.code}>
                  <a
                    href={`/${links.sections.programs}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {program.code} · {program.title.replace("BS in ", "")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">{site.footer.links}</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={college.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {site.footer.facebook}
                </a>
              </li>
              <li>
                <a
                  href={college.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {site.footer.github}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">{site.footer.contact}</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <RiMapPin2Line className="mt-0.5 size-4 shrink-0" />
                {college.location}
              </li>
              <li className="flex items-center gap-2">
                <RiMailLine className="size-4 shrink-0" />
                <a
                  href={`mailto:${college.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {college.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {college.name}. {site.footer.rights}
          </p>
          <p>
            {college.university}, {college.tagline}
          </p>
        </div>
      </div>
    </footer>
  )
}
