import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-global-tips-display",
});

export const metadata: Metadata = {
  title: "mysite.ai - Przykład dla sales",
  description: "Przykładowy materiał o mysite.ai dla zespołu sprzedaży - restauracje, social media, reklamy, strona www.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} min-h-screen bg-white text-[#0a0a0a]`}>
      {children}
    </div>
  );
}
