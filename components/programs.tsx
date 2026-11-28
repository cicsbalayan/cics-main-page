"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PanelHeading, ShotSection } from "@/components/shot-section"
import { programs, site } from "@/data"
import type { CurriculumSemester, Program } from "@/lib/types"
import {
  RiBookOpenLine,
  RiCloseLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiGlobalLine,
  RiSmartphoneLine,
} from "@remixicon/react"

const programIcons = {
  code: RiCodeSSlashLine,
  database: RiDatabase2Line,
  network: RiGlobalLine,
  device: RiSmartphoneLine,
} as const

function CurriculumTable({ sem }: { sem: CurriculumSemester }) {
  if (sem.courses.length === 0) return null

  return (
    <div className="mb-6 last:mb-0">
      <div className="mb-2 rounded-md bg-primary/10 px-4 py-2 ring-1 ring-primary/25">
        <p className="type-readout text-xs text-cyan">{sem.year}</p>
        <p className="text-sm font-semibold text-foreground">{sem.semester}</p>
      </div>

      <div className="scrollbar-hide overflow-x-auto rounded-md ring-1 ring-border">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-muted/60">
              <th className="px-3 py-2 text-left font-semibold text-muted-foreground">
                Code
              </th>
              <th className="px-3 py-2 text-left font-semibold text-muted-foreground">
                Course Title
              </th>
              <th className="px-3 py-2 text-center font-semibold text-muted-foreground">
                Units
              </th>
              <th className="px-3 py-2 text-center font-semibold text-muted-foreground">
                Lec
              </th>
              <th className="px-3 py-2 text-center font-semibold text-muted-foreground">
                Lab
              </th>
              <th className="px-3 py-2 text-left font-semibold text-muted-foreground">
                Prerequisite
              </th>
            </tr>
          </thead>
          <tbody>
            {sem.courses.map((course, i) => (
              <tr
                key={course.code}
                className={
                  i % 2 === 0
                    ? "border-b border-border/50"
                    : "border-b border-border/50 bg-muted/20"
                }
              >
                <td className="px-3 py-2 font-mono font-semibold whitespace-nowrap text-cyan">
                  {course.code}
                </td>
                <td className="px-3 py-2 text-foreground/90">{course.title}</td>
                <td className="px-3 py-2 text-center text-muted-foreground">
                  {course.units}
                </td>
                <td className="px-3 py-2 text-center text-muted-foreground">
                  {course.lec}
                </td>
                <td className="px-3 py-2 text-center text-muted-foreground">
                  {course.lab}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                  {course.prerequisite ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-primary/5 font-semibold">
              <td
                colSpan={2}
                className="px-3 py-2 text-right text-foreground/70"
              >
                TOTAL
              </td>
              <td className="px-3 py-2 text-center text-foreground">
                {sem.totalUnits}
              </td>
              <td className="px-3 py-2 text-center text-foreground">
                {sem.totalLec}
              </td>
              <td className="px-3 py-2 text-center text-foreground">
                {sem.totalLab}
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

type ProgramsProps = {
  items?: Program[]
}

export function Programs({ items = programs }: ProgramsProps) {
  const program = items[0]
  const Icon = programIcons[program.icon]

  return (
    <ShotSection id="programs">
      <PanelHeading
        id="programs"
        title={site.programs.title}
        description={site.programs.description}
      />

      <div className="mt-6 border-t border-border pt-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-primary/20 text-cyan ring-1 ring-primary/40">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="type-subhead">{program.title}</h3>
            <p className="type-readout text-sm text-muted-foreground">
              {program.code}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-pretty text-muted-foreground">
          {program.description}
        </p>

        <Dialog>
          <DialogTrigger
            render={
              <Button size="lg" className="mt-5 w-full gap-2 sm:w-auto" />
            }
          >
            <RiBookOpenLine className="size-4" />
            View curriculum
          </DialogTrigger>

          <DialogContent
            showCloseButton={false}
            className="flex max-h-[85vh] w-[95vw] max-w-6xl flex-col gap-0 overflow-hidden p-0 sm:max-w-6xl"
          >
            <div className="flex items-start justify-between border-b border-border px-5 py-4 sm:px-6">
              <div className="flex flex-col gap-0.5">
                <DialogTitle className="type-subhead text-lg">
                  {program.code} curriculum
                </DialogTitle>
                <p className="text-xs text-muted-foreground">
                  New curriculum, AY 2025–2026
                </p>
              </div>
              <DialogClose
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="shrink-0 bg-secondary"
                  />
                }
              >
                <RiCloseLine />
                <span className="sr-only">Close</span>
              </DialogClose>
            </div>

            <div className="scrollbar-hide overflow-y-auto px-5 py-4 sm:px-6">
              {program.curriculum.map((sem, i) => (
                <CurriculumTable key={i} sem={sem} />
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </ShotSection>
  )
}
