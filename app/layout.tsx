import type { Metadata } from "next";
import "./site.css";
import "./projects.css";
import "./admin.css";

export const metadata: Metadata = {
  title: "HARBI | Developer Portfolio",
  description: "HARBI personal portfolio, projects and professional services",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
