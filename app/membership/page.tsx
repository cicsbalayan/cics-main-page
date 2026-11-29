import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { links, site } from "@/data"
import { cn } from "@/lib/utils"
import {
  RiAndroidFill,
  RiAppleFill,
  RiArrowLeftLine,
  RiArrowRightUpLine,
  RiDownload2Line,
} from "@remixicon/react"

const copy = site.membership

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
}

const platforms = [
  {
    id: "android",
    icon: RiAndroidFill,
    href: links.membershipApp.android,
    variant: "default",
    ...copy.download.android,
  },
  {
    id: "ios",
    icon: RiAppleFill,
    href: links.membershipApp.ios,
    variant: "outline",
    ...copy.download.ios,
  },
] as const

export default function MembershipPage() {
  return (
    <div className="relative isolate min-h-svh overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_45%_at_75%_10%,rgb(58_91_255/0.22),transparent_70%),radial-gradient(40%_40%_at_10%_70%,rgb(139_92_246/0.14),transparent_70%)]"
      />
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <Link
            href={`/${links.sections.services}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <RiArrowLeftLine className="size-4" />
            {copy.backLabel}
          </Link>

          <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src="/images/membership/app-icon.png"
              alt=""
              width={88}
              height={88}
              loading="eager"
              className="size-20 shrink-0 rounded-[22px] shadow-[0_18px_50px_-18px_var(--primary)] ring-1 ring-border sm:size-22"
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>{copy.badge}</Badge>
                <span className="type-readout text-sm text-muted-foreground">
                  {copy.platforms}
                </span>
              </div>
              <h1 className="mt-3 type-title text-balance sm:text-4xl lg:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-4 text-lg text-pretty text-foreground/90">
                {copy.description}
              </p>
              <dl className="mt-6 inline-flex items-baseline gap-4 rounded-md border border-border bg-panel px-4 py-3">
                <dt className="type-readout text-sm text-muted-foreground uppercase">
                  {copy.fee.label}
                </dt>
                <dd className="type-title text-cyan">{copy.fee.amount}</dd>
              </dl>
            </div>
          </header>

          <section
            aria-labelledby="get-the-app"
            className="mt-12 rig-panel p-5 sm:p-6"
          >
            <h2 id="get-the-app" className="type-subhead">
              {copy.download.title}
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
              <ul>
                {platforms.map((platform) => (
                  <li key={platform.id} className="rig-row">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <platform.icon className="size-5 text-cyan" />
                        {platform.label}
                      </span>
                      <a
                        href={platform.href}
                        className={cn(
                          buttonVariants({
                            variant: platform.variant,
                            size: "lg",
                          })
                        )}
                      >
                        <RiDownload2Line />
                        {platform.button}
                      </a>
                    </div>
                    <p className="mt-2 text-sm text-pretty text-muted-foreground">
                      {platform.note}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Only useful when the page is open on a computer. */}
              <figure className="hidden w-40 flex-col items-center gap-3 border-l border-border pl-6 sm:flex">
                <Image
                  src="/images/membership/apk-qr.svg"
                  alt="QR code that downloads the Android app"
                  width={136}
                  height={136}
                  unoptimized
                  className="size-34 rounded-md"
                />
                <figcaption className="text-center text-xs text-pretty text-muted-foreground">
                  {copy.download.qr}
                </figcaption>
              </figure>
            </div>

            <a
              href={links.membershipApp.release}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              {copy.download.allBuilds}
              <RiArrowRightUpLine className="size-4" />
            </a>
          </section>

          <section aria-labelledby="how-to-apply" className="mt-12">
            <h2 id="how-to-apply" className="type-subhead">
              {copy.steps.title}
            </h2>
            <ol className="mt-5 rig-panel p-5 sm:p-6">
              {copy.steps.items.map((step, index) => (
                <li key={step.title} className="rig-row flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/20 type-readout text-sm text-cyan ring-1 ring-primary/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-sm text-pretty text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  )
}
