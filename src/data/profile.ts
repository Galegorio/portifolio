export const profile = {
  name: "Lailson Rodrigues",
  email: "lailsonroodrigues@gmail.com",
  links: {
    github: { url: "https://github.com/Galegorio", label: "github.com/Galegorio" },
    linkedin: {
      url: "https://www.linkedin.com/in/lailson-rodrigues-59b569252/",
      label: "in/lailson-rodrigues",
    },
  },
  /** Public résumé (without phone number). `null` until the file exists in public/resume/. */
  resume: null as string | null,
} as const;
