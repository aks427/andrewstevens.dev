export const site = {
  title: "Andrew Stevens",
  tagline: "Notes on building software",
  description:
    "Writing and projects from Andrew Stevens — software engineering, JavaScript, .NET, and the craft of shipping.",
  url: "https://andrewstevens.dev",
  social: {
    github: "https://github.com/aks427",
    twitter: "https://twitter.com/aks427",
    stackoverflow: "https://stackoverflow.com/users/505108/andrew-stevens",
    linkedin: "https://www.linkedin.com/in/aks427/"
  },
  websites: [
    { label: "andrewstevens.me", href: "https://andrewstevens.me" },
    { label: "andrewstevens.dev", href: "https://andrewstevens.dev" },
    { label: "andrewstevens.photos", href: "https://andrewstevens.photos" }
  ]
};

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
