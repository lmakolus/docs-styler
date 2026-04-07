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
    <div className={`${display.variable} min-h-screen bg-[#ebeae8] text-[#0a0a0a] print:bg-white`}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @page {
              margin: 10mm 12mm;
              size: A4 portrait;
            }
            @media print {
              html {
                font-size: 10.5pt;
              }
              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              /* Bez dopisywania adresów URL przy linkach */
              a[href^="http"]::after,
              a[href^="https"]::after {
                content: none !important;
              }
              /* Obrazki z Next/Image i figure */
              img {
                max-width: 100% !important;
                height: auto !important;
              }
              /* Pełna szerokość treści, bez „ściśnięcia” do wąskiej kolumny */
              .global-tips-doc {
                width: 100% !important;
                max-width: none !important;
                box-shadow: none !important;
              }
            }
          `,
        }}
      />
      {children}
    </div>
  );
}
