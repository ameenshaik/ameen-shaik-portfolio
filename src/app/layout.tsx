import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ameen Shaik — Data Engineer",
  description:
    "Senior Data Engineer specializing in cloud-native pipelines, Azure Lakehouse architecture, and scalable BI systems. Open to full-time roles in big data & ML.",
  keywords: [
    "Data Engineer",
    "Azure",
    "Databricks",
    "ETL pipelines",
    "Power BI",
    "PySpark",
    "Ameen Shaik",
  ],
  openGraph: {
    title: "Ameen Shaik — Data Engineer",
    description:
      "Building pipelines that move millions. Architecting data systems that last.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="noise-bg bg-ink text-snow font-body antialiased">
        {children}
      </body>
    </html>
  );
}
