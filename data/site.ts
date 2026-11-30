import { college } from "./college"
import { links } from "./links"

export const site = {
  seo: {
    title: "CICS Balayan Website",
    titleTemplate: "%s | CICS BSU Balayan",
    description:
      "Landing page of the College of Informatics and Computing Sciences — Batangas State University, The National Engineering University, Balayan Campus. Built in collaboration with Nexus Innovators.",
  },
  header: {
    logoTagline: "BatStateU TNEU Balayan",
    join: "Join Us",
  },
  hero: {
    description:
      "The home of future innovators and technologists. We nurture students in information technology — empowering them to design, build, and manage the digital solutions that shape the future of the Batangas province and beyond.",
    primaryButton: {
      label: "Latest Announcements",
      href: links.sections.announcements,
    },
    secondaryButton: {
      label: "Explore the College",
      href: links.sections.about,
    },
  },
  about: {
    badge: "About the College",
    title: "Shaping the digital leaders of tomorrow",
    description: `The ${college.name} (${college.shortName}) is the academic home of computing programs at ${college.university}, ${college.tagline}. Situated in the coastal town of ${college.campus}, our college brings modern computing education to Batangas, blending theory with practice through project-based learning and community-driven initiatives.`,
    body: "We believe that technology is most powerful when it serves people. Through student organizations, research labs, and industry collaborations, we equip every CICS student not just to use technology — but to create it.",
    mission: {
      title: "Our Mission",
      description:
        "To produce competent, ethical, and socially responsible computing professionals through quality instruction, research, and extension services.",
    },
    vision: {
      title: "Our Vision",
      description:
        "To be a center of excellence in computing education that drives innovation and inclusive digital growth for the province and the nation.",
    },
  },
  programs: {
    badge: "Academic Program",
    title: "One focused path to a career in IT",
    description:
      "The college offers a single four-year program at Balayan Campus — a curriculum built on strong fundamentals, hands-on projects, and industry exposure so graduates are ready to hit the ground running.",
    learnLabel: "What you'll learn",
    careerLabel: "Where you can go",
  },
  announcements: {
    badge: "Announcements",
    title: "News and updates from CICS",
    description:
      "Stay up to date with enrollment schedules, events, seminars, and student activities. Click any post to read the full story.",
    readMore: "Read more",
    backLabel: "Back to announcements",
    footer:
      "For inquiries, visit the CICS office during office hours or reach out to us through the contact details at the bottom of this page.",
  },
  services: {
    badge: "Services",
    title: "Student services for every CICS student",
    description:
      "A growing lineup of services designed to support students from enrollment to graduation. Links and details are on the way.",
    comingSoon: "Coming Soon",
    empty: "New services are on the way. Check back soon.",
    worksButton: "View student works",
    githubButton: "Explore on GitHub",
  },
  membership: {
    badge: "Membership",
    platforms: "Android · iPhone",
    title: "Become a CICS member",
    description:
      "Apply from your phone with the CICS Membership app. Sign in with your school email, send your details, and get a digital member ID once the Student Council approves you.",
    backLabel: "Back to services",
    fee: {
      label: "Membership fee",
      amount: "₱50",
    },
    download: {
      title: "Get the app",
      android: {
        label: "Android",
        button: "Download APK",
        note: "Open the file on your phone. If Android asks, allow your browser to install unknown apps.",
      },
      ios: {
        label: "iPhone",
        button: "Download IPA",
        note: "Not on the App Store yet. This build is unsigned, so install it with AltStore or Sideloadly using your Apple ID.",
      },
      qr: "On a computer? Scan this with your Android phone to download the app.",
      allBuilds: "All builds on GitHub",
    },
    steps: {
      title: "How to apply",
      items: [
        {
          title: "Install the app",
          body: "Download it for Android or iPhone from this page.",
        },
        {
          title: "Create your account",
          body: "Sign up with your @g.batstate-u.edu.ph school email. Other email addresses are not accepted.",
        },
        {
          title: "Fill out the application",
          body: "Enter your full name, SR code, year level, and section. Your contact number is optional.",
        },
        {
          title: "Wait for the council's review",
          body: "The CICS Student Council checks your details. The app shows whether your application is pending, approved, or needs changes.",
        },
        {
          title: "Get your digital member ID",
          body: "Once you are approved, your member number and a QR code appear in the app. Anyone can scan the QR code to confirm your membership is active.",
        },
      ],
    },
  },
  officers: {
    badge: "Student Council",
    title: "Meet the officers of this term",
    description:
      "The CICS Student Council officers working to serve, represent, and build the college community this academic year.",
    term: "AY 2026-2027",
    portfolioLabel: "View Portfolio",
  },
  cta: {
    title: "Become part of the CICS family",
    description: `Join our student organizations, participate in hackathons and seminars, or simply say hello. There's always a place for passionate students at ${college.campus}.`,
    primaryButton: "Get in Touch",
    secondaryButton: "Follow on Facebook",
  },
  footer: {
    description: `The student body and academic programs of the ${college.name}, ${college.university}, ${college.tagline} — ${college.campus}.`,
    navigate: "Navigate",
    programs: "Programs",
    links: "Links",
    contact: "Contact",
    facebook: "CICS Balayan on Facebook",
    github: "CICS on GitHub",
    rights: "All rights reserved.",
  },
}
