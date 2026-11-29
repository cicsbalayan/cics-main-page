export const links = {
  sections: {
    home: "#home",
    about: "#about",
    programs: "#programs",
    services: "#services",
    officers: "#officers",
    announcements: "#announcements",
    nexus: "#nexus",
    contact: "#contact",
  },
  email: "cics.balayan@g.batstate-u.edu.ph",
  facebook: "https://www.facebook.com/profile.php?id=100084500627672",
  github: "https://github.com/cicsbalayan",
  showcase: "https://digital-showcase-web.vercel.app/",
  membership: "/membership",
  // Rebuilt by the cics-membership-app GitHub Actions on every push to main.
  membershipApp: {
    android:
      "https://github.com/cicsbalayan/cics-membership-app/releases/download/app-latest/cics-membership.apk",
    ios: "https://github.com/cicsbalayan/cics-membership-app/releases/download/app-latest/cics-membership-unsigned.ipa",
    release:
      "https://github.com/cicsbalayan/cics-membership-app/releases/tag/app-latest",
  },
}

export const navLinks = [
  { label: "Home", href: links.sections.home },
  { label: "About", href: links.sections.about },
  { label: "Services", href: links.sections.services },
  { label: "Announcements", href: links.sections.announcements },
  { label: "Nexus Innovators", href: links.sections.nexus },
  { label: "Contact", href: links.sections.contact },
]
