import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-global-tips-display",
});

export const metadata: Metadata = {
  title: "mysite.ai - materiał dla Global Tips",
  description: "Mysite.ai pomaga restauracjom w social media, reklamach i stronie - decyzje u klienta",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} text-[#0a0a0a]`}>
      {children}
    </div>
  );
}
