import portfolioData from "../puneeth.json";

export const portfolio = portfolioData as typeof portfolioData;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = {
  github: `https://${portfolio.personal_information.github}`,
  linkedin: `https://${portfolio.personal_information.linkedin}`,
  email: `mailto:${portfolio.personal_information.email}`,
};
