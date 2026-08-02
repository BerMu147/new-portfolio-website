export interface Skill {
  name: string;
  icon: string; // devicon class or custom
}

export const skills: Skill[] = [
  { name: "Azure", icon: "devicon-azure-plain-wordmark" },
  { name: "Linux", icon: "devicon-linux-plain" },
  { name: "Bash", icon: "devicon-bash-plain" },
  { name: "Vim", icon: "devicon-vim-plain" },
  { name: "Git", icon: "devicon-git-plain-wordmark" },
  { name: "Docker", icon: "devicon-docker-plain" },
  { name: "Django", icon: "devicon-django-plain-wordmark" },
  { name: "Angular", icon: "devicon-angularjs-plain-wordmark" },
  { name: "MongoDB", icon: "devicon-mongodb-plain-wordmark" },
  { name: "MySQL", icon: "devicon-mysql-plain-wordmark" },
  { name: "Cypress", icon: "devicon-cypressio-plain-wordmark" },
  { name: "WordPress", icon: "devicon-wordpress-plain-wordmark" },
  { name: "Webflow", icon: "devicon-webflow-original" },
  { name: "M365", icon: "devicon-windows8-original" }, // closest devicon for M365
];
