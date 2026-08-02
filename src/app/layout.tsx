import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AeroBackground from "@/components/AeroBackground";

export const metadata: Metadata = {
  title: "Berin Mujčinović — IT Systems Engineer",
  description:
    "Personal portfolio of Berin Mujčinović — IT Systems Engineer & Web Developer. DevOps, Azure, Linux, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Nunito:wght@300;400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>
        <AeroBackground />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
