export interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    imageUrl?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "IoT - Delivery status tracking",
        description:
            "This was an project created for Faculty presentation. The main idea of this project is to demonstrate personal skills on a new assigment. When it comes to food delivery, there are certain statuses in which delivery can be in. For example accepted, declined, finished etc. The goal of this project is to have an hardware that will show in which status the delivery status is, without checking the mobile application.",
        technologies: ["C", "JavaScript"],
        githubUrl: "https://github.com/BerMu147/IoT-DeliveryStatus",
        liveUrl: "",
    },
    {
        id: 2,
        title: "Docker Services on Cluster",
        description:
            "This project was part of an Internship program where I have started with DevOps position. I wass amazed to learn about the things I didn't know they existed. Little by little, I got hang on it and started creating services like crazy. There are various of different services and settings adjusted for the environment. Some of them are: Prometheus, Graylog, Grafana and Traefik.",
        technologies: ["Shell", "Python"],
        githubUrl: "https://github.com/BerMu147/Linux_Server-DevOps_Intern",
        liveUrl: "",
    },
    {
        id: 3,
        title: "Signal! Flare! SOS Records",
        description:
            "Took over an existing website which was transferred with the ownership procedure. Continued working on already existing codebase and learned more about PHP language. It was a freelance project and a favor to a friend that started this organization. One of the great things to work on!",
        technologies: ["PHP"],
        githubUrl: "",
        liveUrl: "https://www.sfsosrecords.co.uk/",
    },
];
