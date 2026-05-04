import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-global-tips-display",
});

export const metadata: Metadata = {
  title: "mysite.ai x TheFork - Partnership Proposal",
  description: "How mysite.ai helps restaurants grow through social media, ads and websites - exclusive offer for TheFork partners.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} text-[#0a0a0a]`}>
      {children}
    </div>
  );
}
