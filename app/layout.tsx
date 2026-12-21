import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "Rishav Sinha — Software Engineer (DevOps)",
    template: "%s | Rishav Sinha",
  },
  description:
    "Software Engineer (DevOps) with 3+ years building scalable software, automating CI/CD, and deploying cloud-native systems.",
  keywords: ["Rishav Sinha", "Software Engineer", "DevOps", "Python", "Flask", "PostgreSQL", "Docker", "Kubernetes", "Jenkins"],
  authors: [{ name: "Rishav Sinha" }],
  creator: "Rishav Sinha",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Rishav Sinha — Software Engineer (DevOps)",
    description:
      "Building scalable APIs, automating delivery, and deploying cloud-native systems.",
    siteName: "Rishav Sinha",
  },
  twitter: {
    card: "summary",
    title: "Rishav Sinha — Software Engineer (DevOps)",
    description:
      "Building scalable APIs, automating delivery, and deploying cloud-native systems.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://db.onlinewebfonts.com" crossOrigin="anonymous" />
        <link
          href="https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium"
          rel="stylesheet"
        />
        <link
          href="https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg"
          rel="stylesheet"
        />
        {/* Prevent theme flash — default is dark unless a light preference is saved */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('rishav-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}else{document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-white dark:bg-neutral-950">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
