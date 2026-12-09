// src/app/layout.tsx
import { ClerkProvider } from "@clerk/nextjs";
import { LanguageProvider } from "@/context";
import "./globals.css";

// 1. Вэб хуудасны SEO болон таб дээр харагдах мэдээлэл
export const metadata = {
  title: "CINEMORA — Movies & Series",
  description:
    "Discover movies and series, track your watch progress, and save your favorites with CINEMORA.",
};

// 2. Clerk нэвтрэх/бүртгүүлэх цонхны бараан загварын тохиргоо
const clerkAppearance = {
  variables: {
    colorPrimary: "#f43f5e",
    colorBackground: "#11131a",
    colorText: "#f8fafc",
    colorInputBackground: "#191c26",
    colorInputText: "#f8fafc",
  },
};

// 3. Бүх хуудсыг бүрхэх үндсэн суурь бүтэц (Root Layout)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html lang="mn" className="dark" data-theme="dark">
        <body className="flex min-h-screen flex-col bg-bg-dark text-slate-100 antialiased selection:bg-accent-rose selection:text-white">
          <LanguageProvider>{children}</LanguageProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}