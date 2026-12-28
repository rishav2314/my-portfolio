import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "Rishav Sinha — Software Engineer (DevOps & Platform Engineering)",
    template: "%s | Rishav Sinha",
  },
  description:
    "Software Engineer specializing in DevOps and Platform Engineering, building scalable containerized platforms and reliable cloud systems.",
  keywords: ["Rishav Sinha", "Software Engineer", "DevOps", "Python", "Flask", "PostgreSQL", "Docker", "Kubernetes", "Jenkins"],
  authors: [{ name: "Rishav Sinha" }],
  creator: "Rishav Sinha",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Rishav Sinha — Software Engineer (DevOps & Platform Engineering)",
    description:
      "Building scalable APIs, automating delivery, and deploying cloud-native systems.",
    siteName: "Rishav Sinha",
  },
  twitter: {
    card: "summary",
    title: "Rishav Sinha — Software Engineer (DevOps & Platform Engineering)",
    description:
      "Building scalable APIs, automating delivery, and deploying cloud-native systems.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
