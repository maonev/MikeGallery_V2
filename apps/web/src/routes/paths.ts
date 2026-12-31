export const Paths = {
  HOME: "/",
  PROJECTS: "/projects",
  ABOUT: "/about",
  CONTACT: "/contact",

  PROJECTS_DETAIL: (slug: string) => `/projects/${slug}`,
  PROJECTS_DETAIL_ROUTE: "/projects/:slug",

  WORK_EXPERIENCE: (slug: string) => `/about/work-experience/${slug}`,
  WORK_EXPERIENCE_ROUTE: "/about/work-experience/:slug",

  EDUCATION: (slug: string) => `/about/education/${slug}`,
  EDUCATION_ROUTE: "/about/education/:slug",

  ORGANIZATION: (slug: string, experienceSlug: string) =>
    `/about/education/${slug}/organization/${experienceSlug}`,
  ORGANIZATION_ROUTE: "/about/education/:slug/organization/:experienceSlug",

  VOLUNTEER: (slug: string, experienceSlug: string) =>
    `/about/education/${slug}/volunteer/${experienceSlug}`,
  VOLUNTEER_ROUTE: "/about/education/:slug/volunteer/:experienceSlug",

  LOGIN: "/login",
  REGISTER: "/register",
} as const;
