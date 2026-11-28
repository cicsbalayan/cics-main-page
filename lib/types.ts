export type Announcement = {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  date: string
  category: string
  image: string
  author: string
}

export type Work = {
  id: string
  slug: string
  title: string
  description: string
  tags: string[]
  image: string
  author: string
  year: string
}

export type Course = {
  code: string
  title: string
  units: number
  lec: number
  lab: number
  prerequisite?: string
}

export type CurriculumSemester = {
  year: string
  semester: string
  courses: Course[]
  totalUnits: number
  totalLec: number
  totalLab: number
}

export type Program = {
  code: string
  title: string
  description: string
  icon: "database" | "code" | "network" | "device"
  curriculum: CurriculumSemester[]
}

export type Service = {
  id: string
  title: string
  description: string
  icon:
    "enrollment" | "learning" | "library" | "support" | "guidance" | "research"
  href?: string
}

export type Officer = {
  id: string
  name: string
  position: string
  image?: string
  portfolio?: string
}

export type College = {
  name: string
  shortName: string
  university: string
  tagline: string
  campus: string
  location: string
  email: string
  facebook: string
  github: string
  established: number
}

export type Vec3 = [number, number, number]

export type Shot = {
  /** Matches the id of the page section this camera films. */
  id: string
  cam: number
  /** Section name shown on the camera buttons. */
  label: string
  /** What the camera is pointed at on the desk. */
  shotName: string
  position: Vec3
  target: Vec3
  /** How far to pull back on portrait screens. Defaults to fit-by-aspect. */
  mobilePull?: number
}

export type CollabPillar = {
  title: string
  description: string
}

export type Collab = {
  name: string
  shortName: string
  title: string
  description: string
  pillars: CollabPillar[]
  credit: string
  href?: string
  logo?: string
}
