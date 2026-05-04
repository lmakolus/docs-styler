"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

function MysiteLogo({ size = "default", color = "#171717" }: { size?: "default" | "small"; color?: string }) {
  const w = size === "small" ? 93 : 117;
  const h = size === "small" ? 29 : 36;
  return (
    <svg width={w} height={h} viewBox="0 0 117 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28.1247 4C28.7978 6.00815 30.3739 7.58426 32.382 8.2573C30.3739 8.93035 28.7978 10.5065 28.1247 12.5146C27.4517 10.5065 25.8756 8.93035 23.8674 8.2573C25.8756 7.58426 27.4517 6.00815 28.1247 4Z" fill={color}/>
      <path fillRule="evenodd" clipRule="evenodd" d="M21.0292 9.67641C24.1642 9.67641 26.7056 12.2178 26.7056 15.3528V21.0292C26.7056 24.1642 24.1642 26.7056 21.0292 26.7056H9.67641C6.54141 26.7056 4 24.1642 4 21.0292V9.67641H21.0292ZM16.7719 12.5146C15.9882 12.5146 15.3528 13.15 15.3528 13.9337V18.191C15.3528 18.9748 15.9882 19.6101 16.7719 19.6101C17.5557 19.6101 18.191 18.9748 18.191 18.191V13.9337C18.191 13.15 17.5557 12.5146 16.7719 12.5146ZM22.4483 12.5146C21.6646 12.5146 21.0292 13.15 21.0292 13.9337V18.191C21.0292 18.9748 21.6646 19.6101 22.4483 19.6101C23.2321 19.6101 23.8674 18.9748 23.8674 18.191V13.9337C23.8674 13.15 23.2321 12.5146 22.4483 12.5146Z" fill={color}/>
      <path d="M66.5145 24.0905C65.6802 24.0905 64.9429 23.9709 64.3027 23.7316C63.6624 23.4923 63.1353 23.1431 62.7214 22.6839C62.314 22.2247 62.0488 21.6686 61.926 21.0154L64.2833 20.5691C64.432 21.1059 64.6939 21.5069 65.069 21.772C65.4506 22.0307 65.9486 22.1601 66.563 22.1601C67.1838 22.1601 67.6753 22.0372 68.0375 21.7914C68.4061 21.5392 68.5905 21.2288 68.5905 20.8601C68.5905 20.5497 68.4708 20.2943 68.2315 20.0938C67.9922 19.8868 67.6236 19.7284 67.1256 19.6184L65.2728 19.2207C64.2509 19.0008 63.4878 18.6386 62.9833 18.1342C62.4789 17.6297 62.2267 16.9798 62.2267 16.1843C62.2267 15.5117 62.411 14.9297 62.7796 14.4382C63.1483 13.9466 63.6592 13.5651 64.3124 13.2935C64.972 13.0218 65.7352 12.886 66.6018 12.886C67.4231 12.886 68.1281 13.0024 68.7166 13.2352C69.3116 13.4681 69.7901 13.7947 70.1523 14.215C70.5209 14.6289 70.7764 15.1172 70.9187 15.6799L68.6681 16.1261C68.5452 15.7445 68.3221 15.4244 67.9987 15.1657C67.6753 14.9006 67.2194 14.768 66.6309 14.768C66.0941 14.768 65.6446 14.8876 65.2825 15.1269C64.9268 15.3597 64.7489 15.6605 64.7489 16.0291C64.7489 16.346 64.8686 16.6079 65.1078 16.8149C65.3471 17.0218 65.7416 17.1835 66.2914 17.2999L68.1345 17.688C69.1628 17.9078 69.9259 18.2603 70.4239 18.7454C70.9219 19.2304 71.1709 19.8545 71.1709 20.6176C71.1709 21.3032 70.9736 21.9078 70.5791 22.4317C70.1846 22.9491 69.6349 23.3565 68.93 23.654C68.2315 23.945 67.4264 24.0905 66.5145 24.0905Z" fill={color}/>
      <path d="M72.5395 23.8674V13.0218H75.0617V23.8674H72.5395ZM72.491 11.4503V9.07357H75.1102V11.4503H72.491Z" fill={color}/>
      <path d="M94.7274 23.8674V21.0833H97.6085V23.8674H94.7274Z" fill={color}/>
      <path d="M102.717 24.0905C102.032 24.0905 101.414 23.9677 100.864 23.7219C100.314 23.4697 99.8811 23.1011 99.5642 22.616C99.2474 22.131 99.0889 21.5327 99.0889 20.8213C99.0889 20.207 99.2021 19.6993 99.4284 19.2983C99.6613 18.8973 99.9717 18.5772 100.36 18.3379C100.754 18.0986 101.197 17.9175 101.689 17.7947C102.18 17.6718 102.691 17.5845 103.221 17.5327C103.849 17.4616 104.36 17.4002 104.754 17.3484C105.149 17.2967 105.437 17.2126 105.618 17.0962C105.805 16.9798 105.899 16.7987 105.899 16.5529V16.5044C105.899 16.1487 105.828 15.848 105.686 15.6023C105.543 15.35 105.33 15.1593 105.045 15.0299C104.767 14.8941 104.421 14.8262 104.007 14.8262C103.587 14.8262 103.221 14.8909 102.911 15.0202C102.607 15.1496 102.358 15.3177 102.164 15.5247C101.97 15.7316 101.828 15.9547 101.737 16.194L99.3993 15.7187C99.6127 15.0784 99.9426 14.5513 100.389 14.1374C100.835 13.7171 101.365 13.4034 101.98 13.1964C102.601 12.9895 103.273 12.886 103.998 12.886C104.508 12.886 105.023 12.9475 105.54 13.0703C106.064 13.1867 106.542 13.3872 106.976 13.6718C107.409 13.9563 107.758 14.3379 108.023 14.8165C108.289 15.2951 108.421 15.8965 108.421 16.6209V23.8674H106.006V22.3735H105.909C105.747 22.6774 105.524 22.962 105.239 23.2272C104.961 23.4859 104.612 23.696 104.192 23.8577C103.778 24.0129 103.286 24.0905 102.717 24.0905ZM103.367 22.2183C103.891 22.2183 104.34 22.1148 104.715 21.9078C105.097 21.7009 105.391 21.4293 105.598 21.093C105.812 20.7502 105.918 20.3783 105.918 19.9774V18.6968C105.834 18.7615 105.692 18.823 105.491 18.8812C105.297 18.9394 105.078 18.9911 104.832 19.0364C104.593 19.0816 104.353 19.1205 104.114 19.1528C103.881 19.1851 103.684 19.211 103.522 19.2304C103.147 19.2821 102.808 19.3662 102.504 19.4826C102.2 19.599 101.96 19.7639 101.786 19.9774C101.618 20.1843 101.534 20.4559 101.534 20.7922C101.534 21.1027 101.611 21.3646 101.766 21.578C101.928 21.785 102.145 21.9434 102.416 22.0534C102.694 22.1633 103.011 22.2183 103.367 22.2183Z" fill={color}/>
      <path d="M110.304 23.8674V13.0218H112.826V23.8674H110.304ZM110.255 11.4503V9.07357H112.875V11.4503H110.255Z" fill={color}/>
      <path d="M52.3888 25.7688L51.7971 27.7381C51.9652 27.8092 52.198 27.8707 52.4955 27.9224C52.7995 27.9741 53.1293 28 53.485 28C54.1382 28 54.7041 27.8933 55.1827 27.6799C55.6612 27.4664 56.0654 27.1528 56.3953 26.7389C56.7251 26.3314 57 25.8399 57.2199 25.2643L61.8763 13.0218H59.2085L57.1617 18.92C56.9288 19.612 56.7251 20.3072 56.5505 21.0057C56.487 21.2571 56.4236 21.5107 56.3601 21.7665C56.3018 21.5107 56.2456 21.2571 56.1916 21.0057C56.0428 20.3137 55.852 19.6184 55.6192 18.92L53.6402 13.0218H50.9434L55.0372 23.9062L54.8819 24.595C54.7979 25.0089 54.6556 25.3226 54.4551 25.536C54.2546 25.7559 54.0056 25.8852 53.7081 25.924C53.4106 25.9693 53.0711 25.9434 52.6895 25.8464L52.3888 25.7688Z" fill={color}/>
      <path d="M80.4605 13.0218V10.4414H77.9382V13.0218H76.3958V15.0008H77.9382V21.0251C77.9382 21.9822 78.2163 22.7195 78.7725 23.2369C79.3287 23.7542 80.1274 24.0129 81.1686 24.0129C81.4338 24.0129 81.7119 23.9935 82.0029 23.9547C82.2939 23.9224 82.5785 23.8642 82.8566 23.7801L82.4589 21.8302C82.3424 21.8561 82.1872 21.8852 81.9932 21.9175C81.8057 21.9434 81.6537 21.9563 81.5373 21.9563C81.1557 21.9563 80.8808 21.8658 80.7127 21.6847C80.5445 21.4972 80.4605 21.2061 80.4605 20.8116V15.0008H82.5559V13.0218H80.4605Z" fill={color}/>
      <path d="M35.1399 13.0218V23.8674H37.6621V17.2223C37.6621 16.7373 37.7526 16.3298 37.9337 16C38.1148 15.6702 38.3573 15.4212 38.6613 15.253C38.9717 15.0849 39.3112 15.0008 39.6799 15.0008C40.2167 15.0008 40.6564 15.169 40.9992 15.5053C41.342 15.8351 41.5133 16.2749 41.5133 16.8246V23.8674H43.9774V17.0574C43.9774 16.65 44.055 16.2943 44.2102 15.9903C44.3719 15.6799 44.6015 15.4373 44.899 15.2627C45.1964 15.0881 45.5457 15.0008 45.9466 15.0008C46.464 15.0008 46.907 15.156 47.2757 15.4665C47.6443 15.7769 47.8286 16.2684 47.8286 16.941V23.8674H50.3509V16.5529C50.3509 15.7445 50.1989 15.0687 49.8949 14.5255C49.591 13.9757 49.1803 13.5586 48.6629 13.274C48.1455 12.9895 47.5602 12.8472 46.907 12.8472C46.3444 12.8472 45.8141 12.9572 45.3161 13.177C44.8246 13.3905 44.3977 13.7138 44.0356 14.1471C43.7865 14.446 43.5882 14.7988 43.4406 15.2055C43.2347 14.517 42.9383 13.9766 42.5513 13.5845C42.0728 13.093 41.4422 12.8472 40.6597 12.8472C40.1811 12.8472 39.7219 12.9475 39.2821 13.1479C38.8488 13.342 38.4673 13.6427 38.1374 14.0501C37.9118 14.3344 37.7271 14.677 37.5833 15.0779L37.5069 13.0218H35.1399Z" fill={color}/>
      <path d="M85.5445 23.4018C86.3335 23.861 87.2745 24.0905 88.3675 24.0905C89.1759 24.0905 89.8937 23.9709 90.5211 23.7316C91.1549 23.4859 91.6819 23.1463 92.1023 22.713C92.5227 22.2732 92.8202 21.7623 92.9948 21.1803L90.6763 20.7049C90.5663 21.0089 90.4014 21.2676 90.1815 21.481C89.9617 21.688 89.6997 21.8464 89.3958 21.9563C89.0983 22.0598 88.7652 22.1116 88.3966 22.1116C87.8404 22.1116 87.3521 21.9919 86.9317 21.7526C86.5114 21.5133 86.1848 21.1576 85.952 20.6855C85.7426 20.2609 85.6273 19.75 85.6063 19.1528H93.1597V18.3573C93.1597 17.4066 93.0271 16.5885 92.762 15.903C92.5033 15.211 92.1411 14.6419 91.6755 14.1956C91.2163 13.7494 90.686 13.4196 90.0845 13.2061C89.4895 12.9927 88.8622 12.886 88.2026 12.886C87.1678 12.886 86.2656 13.1253 85.496 13.6039C84.7329 14.076 84.1411 14.7324 83.7207 15.5732C83.3068 16.4139 83.0999 17.3937 83.0999 18.5125C83.0999 19.6443 83.3101 20.6273 83.7304 21.4616C84.1573 22.2959 84.762 22.9426 85.5445 23.4018ZM85.6159 17.4357C85.649 17.0283 85.7449 16.6532 85.9035 16.3104C86.1104 15.8707 86.4079 15.5214 86.7959 15.2627C87.184 14.9976 87.6561 14.865 88.2123 14.865C88.7684 14.865 89.2309 14.9943 89.5995 15.253C89.9746 15.5117 90.2559 15.8739 90.4435 16.3395C90.5773 16.6671 90.6633 17.0325 90.7017 17.4357H85.6159Z" fill={color}/>
    </svg>
  );
}

function PageHeader({ pageNum, totalPages }: { pageNum: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-between mb-6 flex-shrink-0">
      <MysiteLogo size="small" />
      <span className="text-xs text-zinc-400 font-medium">{pageNum} / {totalPages}</span>
    </div>
  );
}

function PageFooter() {
  return (
    <div className="mt-auto pt-4 flex items-center justify-between flex-shrink-0">
      <span className="text-[10px] text-zinc-400">Dokument poufny - mysite.ai</span>
      <span className="text-[10px] text-zinc-400">mysite.ai &copy; 2026</span>
    </div>
  );
}

type ChipVariant = "green" | "red" | "amber" | "blue" | "purple" | "gray";
const chipStyles: Record<ChipVariant, string> = {
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-red-100 text-red-700",
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  gray: "bg-zinc-100 text-zinc-500",
};

function Chip({ variant, children }: { variant: ChipVariant; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${chipStyles[variant]}`}>
      {children}
    </span>
  );
}

const TOTAL_PAGES = 8;

const restaurants = [
  {
    name: "Fedde",
    loc: null,
    konto: { v: "green" as ChipVariant, t: "ma" },
    strona: { v: "green" as ChipVariant, t: "restauracjafedde.pl" },
    ads: { v: "green" as ChipVariant, t: "aktywne" },
    qr: { v: "green" as ChipVariant, t: "QR + atrybucja" },
    fork: { v: "green" as ChipVariant, t: "tak" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "blue" as ChipVariant, t: "Asia" },
    approval: { v: "purple" as ChipVariant, t: "ustalić" },
  },
  {
    name: "Crudo",
    loc: "Sopot + Gdynia",
    konto: { v: "green" as ChipVariant, t: "ma" },
    strona: { v: "green" as ChipVariant, t: "zrobiona" },
    ads: { v: "red" as ChipVariant, t: "do założenia" },
    qr: { v: "red" as ChipVariant, t: "brak QR" },
    fork: { v: "green" as ChipVariant, t: "tak" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "blue" as ChipVariant, t: "Asia" },
    approval: { v: "purple" as ChipVariant, t: "Ania Janta?" },
  },
  {
    name: "Moshi Moshi",
    loc: "Sopot + Gdynia",
    konto: { v: "green" as ChipVariant, t: "ma" },
    strona: { v: "amber" as ChipVariant, t: "w trakcie" },
    ads: { v: "green" as ChipVariant, t: "konto + posty" },
    qr: { v: "amber" as ChipVariant, t: "po stronie" },
    fork: { v: "amber" as ChipVariant, t: "do wpięcia przy stronie" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "amber" as ChipVariant, t: "Ola → Asia" },
    approval: { v: "green" as ChipVariant, t: "Ola" },
  },
  {
    name: "Da Guido",
    loc: "Sopot",
    konto: { v: "red" as ChipVariant, t: "brak" },
    strona: { v: "red" as ChipVariant, t: "brak dostępu" },
    ads: { v: "red" as ChipVariant, t: "brak" },
    qr: { v: "red" as ChipVariant, t: "brak" },
    fork: { v: "red" as ChipVariant, t: "brak" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "red" as ChipVariant, t: "brak osoby" },
    approval: { v: "red" as ChipVariant, t: "brak kontaktu" },
  },
  {
    name: "Pier 3",
    loc: "Kopenhaga",
    konto: { v: "red" as ChipVariant, t: "brak" },
    strona: { v: "red" as ChipVariant, t: "brak dostępu" },
    ads: { v: "amber" as ChipVariant, t: "planowane" },
    qr: { v: "red" as ChipVariant, t: "brak" },
    fork: { v: "red" as ChipVariant, t: "brak" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "amber" as ChipVariant, t: "Julietta (od V)" },
    approval: { v: "purple" as ChipVariant, t: "Julietta sam.?" },
  },
  {
    name: "Thai Thai",
    loc: "Warszawa · Sopot · Gdańsk · Poznań · Wrocław",
    konto: { v: "amber" as ChipVariant, t: "potencjalnie" },
    strona: { v: "red" as ChipVariant, t: "do zrobienia" },
    ads: { v: "amber" as ChipVariant, t: "planowane" },
    qr: { v: "red" as ChipVariant, t: "po stronie" },
    fork: { v: "green" as ChipVariant, t: "tak" },
    budzet: { v: "purple" as ChipVariant, t: "ustalić" },
    content: { v: "blue" as ChipVariant, t: "Kasia" },
    approval: { v: "purple" as ChipVariant, t: "ustalić" },
  },
];

export default function SlavImperiumPage() {
  return (
    <div className="min-h-screen bg-zinc-100 py-10 flex flex-col items-center gap-10 font-sans print-wrapper">
      <div className="no-print fixed top-6 right-6 z-50">
        <button className="bg-[#0a0a0a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-800 transition-colors cursor-pointer" id="printBtn">Drukuj / Zapisz PDF</button>
        <script dangerouslySetInnerHTML={{ __html: `document.getElementById('printBtn').addEventListener('click', function() { window.print(); })` }} />
      </div>

      {/* ===== PAGE 1 - Tytuł + Decyzje ===== */}
      <div className="a4-page">
        <PageHeader pageNum={1} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Status projektu · Podsumowanie + Oferta</p>
            <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-tight text-[#0a0a0a] mb-4">
              Slav Imperium
            </h1>
            <p className="text-[15px] text-zinc-600 leading-relaxed max-w-[440px] mb-6">
              Kompleksowa obsługa social media, reklam i stron dla całego portfolio Sławka. Każda restauracja jako osobna organizacja z własnym planem Concierge.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Partner: Sławek", "6 restauracji", "12 lokalizacji", "Pakiet: Concierge", "Zobowiązanie 12 mies."].map((tag) => (
                <span key={tag} className="text-[11px] font-medium px-3 py-1 rounded-full border border-zinc-200 text-zinc-500">{tag}</span>
              ))}
            </div>
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-6" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Decyzje wymagane od Sławka</p>

          <div className="rounded-2xl bg-[#0a0a0a] text-white p-6 mb-6">
            <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-500 font-semibold mb-4">Do ustalenia - wszystkie lokale</p>
            <div className="space-y-4">
              {[
                "Budżety na Meta Adsy per restauracja",
                "Kto approvuje content per lokal (jedna osoba)",
                "Kto decyduje o promocjach - Sławek centralnie czy managerowie?",
              ].map((dec, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-[11px] font-bold text-zinc-400 flex-shrink-0">{i + 1}</span>
                  <p className="text-[13px] text-zinc-300 leading-relaxed">{dec}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Harmonogram sesji - Mysite</p>

          <div className="grid grid-cols-3 gap-3">
            {[
              { day: "Poniedziałek", items: [{ time: "11:00", rest: "Moshi Moshi" }, { time: "15:00", rest: "Crudo Sopot" }] },
              { day: "Wtorek", items: [{ time: "15:00", rest: "Fedde" }] },
              { day: "Środa", items: [{ time: "11:00", rest: "Da Guido" }] },
            ].map((day) => (
              <div key={day.day} className="rounded-xl border border-zinc-100 overflow-hidden">
                <div className="bg-zinc-50 px-3 py-2 border-b border-zinc-100">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-zinc-500 font-semibold">{day.day}</p>
                </div>
                <div className="p-3 space-y-2">
                  {day.items.map((item) => (
                    <div key={item.rest} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] flex-shrink-0" />
                      <span className="text-[13px] font-bold text-[#0a0a0a]">{item.time}</span>
                      <span className="text-[12px] text-zinc-500">{item.rest}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 2 - Status per restauracja (1/2) ===== */}
      <div className="a4-page">
        <PageHeader pageNum={2} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Status per restauracja</p>
          <h2 className="text-[22px] font-extrabold text-[#0a0a0a] leading-tight mb-4">Usługi techniczne i content</h2>

          <div className="flex flex-wrap gap-1.5 mb-5">
            <Chip variant="green">gotowe</Chip>
            <Chip variant="amber">w trakcie</Chip>
            <Chip variant="red">brak</Chip>
            <Chip variant="blue">do zrobienia</Chip>
            <Chip variant="purple">decyzja Sławka</Chip>
          </div>

          <div className="space-y-3">
            {restaurants.slice(0, 3).map((r) => (
              <div key={r.name} className="rounded-xl bg-white border border-zinc-200/60 p-4">
                <div className="flex items-baseline gap-2 mb-3">
                  <p className="text-[14px] font-bold text-[#0a0a0a]">{r.name}</p>
                  {r.loc && <p className="text-[11px] text-zinc-400">{r.loc}</p>}
                </div>
                <div className="grid grid-cols-4 gap-x-4 gap-y-2.5">
                  {[
                    ["Konto mysite.ai", r.konto],
                    ["Strona", r.strona],
                    ["Meta Ads", r.ads],
                    ["QR / Atrybucja", r.qr],
                    ["Fork", r.fork],
                    ["Budżet ads", r.budzet],
                    ["Content", r.content],
                    ["Approval", r.approval],
                  ].map(([label, val]) => {
                    const v = val as { v: ChipVariant; t: string };
                    return (
                      <div key={label as string}>
                        <p className="text-[9px] uppercase tracking-wider text-zinc-300 font-semibold mb-0.5">{label as string}</p>
                        <Chip variant={v.v}>{v.t}</Chip>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 3 - Status per restauracja (2/2) ===== */}
      <div className="a4-page">
        <PageHeader pageNum={3} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Status per restauracja - cd.</p>

          <div className="space-y-3 mb-8">
            {restaurants.slice(3).map((r) => (
              <div key={r.name} className="rounded-xl bg-white border border-zinc-200/60 p-4">
                <div className="flex items-baseline gap-2 mb-3">
                  <p className="text-[14px] font-bold text-[#0a0a0a]">{r.name}</p>
                  {r.loc && <p className="text-[11px] text-zinc-400">{r.loc}</p>}
                </div>
                <div className="grid grid-cols-4 gap-x-4 gap-y-2.5">
                  {[
                    ["Konto mysite.ai", r.konto],
                    ["Strona", r.strona],
                    ["Meta Ads", r.ads],
                    ["QR / Atrybucja", r.qr],
                    ["Fork", r.fork],
                    ["Budżet ads", r.budzet],
                    ["Content", r.content],
                    ["Approval", r.approval],
                  ].map(([label, val]) => {
                    const v = val as { v: ChipVariant; t: string };
                    return (
                      <div key={label as string}>
                        <p className="text-[9px] uppercase tracking-wider text-zinc-300 font-semibold mb-0.5">{label as string}</p>
                        <Chip variant={v.v}>{v.t}</Chip>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-5" />
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Kolejne kroki - priorytety</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-zinc-100 overflow-hidden">
              <div className="bg-zinc-50 px-4 py-2.5 border-b border-zinc-100 flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Fedde</p>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">sesja wt. 15:00</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Asia kręci filmiki</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Mierzenie wyników z QR kodami</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-100 overflow-hidden">
              <div className="bg-zinc-50 px-4 py-2.5 border-b border-zinc-100 flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Crudo</p>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">sesja pon. 15:00</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Asia kręci filmiki + robi zdjęcia</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Założyć konto Meta Ads + kampanię <span className="text-zinc-400 text-[11px]">wzór z Fedde</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Wpiąć QR kody i atrybucję</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 4 - Priorytety cd. ===== */}
      <div className="a4-page">
        <PageHeader pageNum={4} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Priorytety - cd.</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-zinc-100 overflow-hidden">
              <div className="bg-zinc-50 px-4 py-2.5 border-b border-zinc-100 flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Moshi Moshi</p>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">sesja pon. 11:00</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Dokończyć i odpalić stronę <span className="text-zinc-400 text-[11px] block">QR kody + fork po odpaleniu</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Przekazanie contentu Ola → Asia <span className="text-zinc-400 text-[11px] block">ustalić kto approvuje po przejęciu</span></p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-100 overflow-hidden">
              <div className="bg-zinc-50 px-4 py-2.5 border-b border-zinc-100 flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Da Guido</p>
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">sesja śr. 11:00</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Uzyskać dostęp do strony + SM <span className="text-zinc-400 text-[11px] block">zidentyfikować osobę kontaktową</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Założyć konto w apce + rozważyć system rezerwacji</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Wskazać osobę do contentu</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-red-200 overflow-hidden">
              <div className="bg-red-50 px-4 py-2.5 border-b border-red-200 flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Pier 3</p>
                <span className="text-[10px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Martin kończy IV</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Pobrać dostępy SM od Toma <span className="text-zinc-400 text-[11px] block">pilne - przed końcem kwietnia</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Uzyskać dostęp do strony</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Założyć konto w apce + Meta Adsy</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Onboarding Julietty + ustalenie approvalów</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-100 overflow-hidden">
              <div className="bg-zinc-50 px-4 py-2.5 border-b border-zinc-100">
                <p className="text-[13px] font-bold text-[#0a0a0a]">Thai Thai</p>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Zrobić stronę - potrzebujemy dostępy <span className="text-zinc-400 text-[11px] block">Kasia dostarczy dostępy</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">QR kody do zrobienia po stronie</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Uruchomić Meta Adsy - 5 lokalizacji <span className="text-zinc-400 text-[11px] block">Warszawa · Sopot · Gdańsk · Poznań · Wrocław - Kasia dostarcza materiały</span></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <p className="text-[12px] text-zinc-700">Ewentualnie założyć konto w apce</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 5 - Oferta Concierge ===== */}
      <div className="a4-page">
        <PageHeader pageNum={5} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Oferta indywidualna · mysite.ai</p>
          <h2 className="text-[24px] font-extrabold text-[#0a0a0a] leading-tight mb-2">Co zawiera Concierge</h2>
          <p className="text-[13px] text-zinc-600 leading-relaxed mb-6">Każda restauracja dostaje ten sam pakiet - pełna obsługa marketingowa pod klucz.</p>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { icon: "👤", title: "Osobisty opiekun + spec. od reklam", desc: "Konkretne osoby odpowiedzialne za marketing lokalu. Planują, tworzą, optymalizują." },
              { icon: "📱", title: "15 gotowych postów miesięcznie", desc: "Posty dopasowane do restauracji - zatwierdzasz jednym kliknięciem. Plus nielimitowany dostęp do narzędzia." },
              { icon: "📊", title: "Meta Adsy", desc: "Reklamy na Facebooku i Instagramie. Ustawiasz budżet - reszta automatycznie." },
              { icon: "🌐", title: "Strona internetowa", desc: "Strona z menu, godzinami i danymi kontaktowymi. Możliwość zamówień online." },
              { icon: "📸", title: "Profesjonalne zdjęcia", desc: "Sesja zdjęciowa restauracji i dań. Przyjeżdżamy i robimy. Bez dopłat." },
              { icon: "📈", title: "Miesięczny raport", desc: "Wyniki i konkretny plan działań na kolejny miesiąc." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-zinc-50 border border-zinc-100 p-4">
                <p className="text-[18px] mb-2">{item.icon}</p>
                <p className="text-[12px] font-bold text-[#0a0a0a] mb-1">{item.title}</p>
                <p className="text-[11px] text-zinc-500 leading-snug mb-2">{item.desc}</p>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">w cenie</span>
              </div>
            ))}
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-5" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Model cenowy</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#0a0a0a] text-white p-5">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">Concierge - per restauracja</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-black text-white">1 299</span>
                <span className="text-[14px] font-medium text-zinc-400">zł / mc</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-2">Pełna obsługa: opiekun, posty, ads, strona, zdjęcia, raport</p>
            </div>
            <div className="rounded-xl border-2 border-[#0a0a0a] p-5">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400 mb-2">Reklamy na dodatkowy adres</p>
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-black text-[#0a0a0a]">99</span>
                <span className="text-[14px] font-medium text-zinc-500">zł / mc</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-2">Osobna strategia reklamowa dla każdej dodatkowej lokalizacji</p>
            </div>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 6 - Wycena per restauracja ===== */}
      <div className="a4-page">
        <PageHeader pageNum={6} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Wycena per restauracja</p>
          <h2 className="text-[22px] font-extrabold text-[#0a0a0a] leading-tight mb-5">Concierge 1 299 zł/mc · dodatkowy adres +99 zł/mc</h2>

          <div className="space-y-2 mb-6">
            {[
              { name: "Fedde", loc: null, adresy: "1 adres", skladowe: "Concierge base", promo: "650 zł", regular: "1 299 zł" },
              { name: "Crudo", loc: "Sopot + Gdynia", adresy: "2 adresy", skladowe: "Concierge + reklamy Gdynia (+99 zł)", promo: "699 zł", regular: "1 398 zł" },
              { name: "Moshi Moshi", loc: "Sopot + Gdynia", adresy: "2 adresy", skladowe: "Concierge + reklamy Gdynia (+99 zł)", promo: "699 zł", regular: "1 398 zł" },
              { name: "Da Guido", loc: "Sopot", adresy: "1 adres", skladowe: "Concierge base", promo: "650 zł", regular: "1 299 zł" },
              { name: "Pier 3", loc: "Kopenhaga", adresy: "1 adres", skladowe: "Concierge base", promo: "650 zł", regular: "1 299 zł" },
              { name: "Thai Thai", loc: "5 miast", adresy: "5 adresów", skladowe: "Concierge + 4× reklamy (+396 zł)", promo: "848 zł", regular: "1 695 zł" },
            ].map((r) => (
              <div key={r.name} className="rounded-xl border border-zinc-100 px-4 py-3 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <p className="text-[13px] font-bold text-[#0a0a0a]">{r.name}</p>
                    {r.loc && <p className="text-[10px] text-zinc-400">{r.loc}</p>}
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{r.adresy} · {r.skladowe}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[11px] font-bold text-emerald-600">{r.promo}</p>
                  <p className="text-[10px] text-zinc-400">msc 1-2</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[13px] font-bold text-[#0a0a0a]">{r.regular}</p>
                  <p className="text-[10px] text-zinc-400">od msc 3</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0a0a0a] text-white p-6 mb-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-zinc-700 text-zinc-300 px-2.5 py-0.5 rounded-full">Oferta specjalna</span>
            </div>
            <h3 className="text-[20px] font-extrabold text-white mb-1">50% zniżki na pierwsze 2 miesiące</h3>
            <p className="text-[12px] text-zinc-500 mb-5">Cena regularna obowiązuje od 3. miesiąca. Zobowiązanie roczne.</p>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-zinc-500 w-20">Miesiąc 1-2</span>
                <span className="text-[13px] text-zinc-600 line-through">8 388 zł</span>
                <span className="text-[18px] font-black text-emerald-400">4 194 zł / mc</span>
                <span className="text-[10px] font-bold bg-emerald-900/40 text-emerald-400 px-2 py-0.5 rounded-full">oszczędzasz 4 194 zł</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-zinc-500 w-20">Miesiąc 3-12</span>
                <span className="text-[13px] text-zinc-600 invisible">8 388 zł</span>
                <span className="text-[18px] font-black text-white">8 388 zł / mc</span>
                <span className="text-[10px] font-medium text-zinc-500 px-2 py-0.5 rounded-full">cena regularna</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#0a0a0a] p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Cena regularna od 3. miesiąca</p>
              <p className="text-[12px] text-zinc-500">6 restauracji · 12 lokalizacji · pełna obsługa</p>
            </div>
            <div className="text-right">
              <div className="flex items-baseline gap-1">
                <span className="text-[36px] font-black text-[#0a0a0a]">8 388</span>
                <span className="text-[14px] font-medium text-zinc-400">zł / mc</span>
              </div>
            </div>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 7 - Rozbicie kosztów ===== */}
      <div className="a4-page">
        <PageHeader pageNum={7} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Szczegółowe rozbicie kosztów</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { name: "Fedde", loc: null, price: "1 299 zł/mc", lines: [{ l: "Concierge - 1 lokal, 1 adres", v: "1 299 zł" }], extras: [] },
              { name: "Crudo", loc: "Sopot + Gdynia", price: "1 398 zł/mc", lines: [{ l: "Concierge - Sopot (base)", v: "1 299 zł" }], extras: [{ l: "Reklamy 2. adres - Gdynia", v: "99 zł" }] },
              { name: "Moshi Moshi", loc: "Sopot + Gdynia", price: "1 398 zł/mc", lines: [{ l: "Concierge - Sopot (base)", v: "1 299 zł" }], extras: [{ l: "Reklamy 2. adres - Gdynia", v: "99 zł" }] },
              { name: "Da Guido", loc: "Sopot", price: "1 299 zł/mc", lines: [{ l: "Concierge - 1 lokal, 1 adres", v: "1 299 zł" }], extras: [] },
              { name: "Pier 3", loc: "Kopenhaga", price: "1 299 zł/mc", lines: [{ l: "Concierge - 1 lokal, 1 adres", v: "1 299 zł" }], extras: [] },
              {
                name: "Thai Thai",
                loc: "5 miast",
                price: "1 695 zł/mc",
                lines: [{ l: "Concierge - Warszawa (base)", v: "1 299 zł" }],
                extras: [
                  { l: "Reklamy Sopot", v: "99 zł" },
                  { l: "Reklamy Gdańsk", v: "99 zł" },
                  { l: "Reklamy Poznań", v: "99 zł" },
                  { l: "Reklamy Wrocław", v: "99 zł" },
                ],
              },
            ].map((r) => (
              <div key={r.name} className="rounded-xl border border-zinc-100 overflow-hidden">
                <div className="bg-zinc-50 px-3 py-2.5 border-b border-zinc-100 flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <p className="text-[12px] font-bold text-[#0a0a0a]">{r.name}</p>
                    {r.loc && <p className="text-[10px] text-zinc-400">{r.loc}</p>}
                  </div>
                  <p className="text-[12px] font-bold text-[#0a0a0a]">{r.price}</p>
                </div>
                <div className="p-3 space-y-1">
                  {r.lines.map((line) => (
                    <div key={line.l} className="flex justify-between items-center">
                      <p className="text-[11px] font-medium text-[#0a0a0a]">{line.l}</p>
                      <p className="text-[11px] font-medium text-[#0a0a0a]">{line.v}</p>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-1 mt-1">
                    {["Opiekun", "15 postów", "Meta Ads", "Strona", "Zdjęcia", "Raport"].map((f) => (
                      <span key={f} className="text-[9px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">✓ {f}</span>
                    ))}
                  </div>
                  {r.extras.length > 0 && (
                    <div className="border-t border-zinc-100 mt-2 pt-2 space-y-1">
                      {r.extras.map((ex) => (
                        <div key={ex.l} className="flex justify-between items-center">
                          <p className="text-[10px] text-zinc-400">{ex.l}</p>
                          <p className="text-[10px] text-zinc-500">{ex.v}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 8 - Kolejne kroki + Kontakt ===== */}
      <div className="a4-page">
        <PageHeader pageNum={8} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Kolejne kroki</p>
          <h2 className="text-[24px] font-extrabold text-[#0a0a0a] leading-tight mb-8">Co dalej?</h2>

          <div className="space-y-5 mb-8">
            {[
              {
                t: "Sławek potwierdza budżety na Meta Adsy per restauracja",
                d: "Budżet na reklamy jest osobną kwotą ponad abonament. Sugerujemy 30 zł/lokalizacja/dzień.",
              },
              {
                t: "Ustalenie kto approvuje content i decyduje o promocjach",
                d: "Per każdy lokal potrzebujemy jednej osoby kontaktowej do zatwierdzania postów i podejmowania decyzji o kampaniach.",
              },
              {
                t: "Ustalenie budżetów na kampanie",
                d: "Sugerujemy 30 zł/lokalizacja/dzień. Przy 12 lokalizacjach to ok. 360 zł/dzień łącznie na Meta Adsy.",
              },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-[#0a0a0a] text-white flex items-center justify-center text-[12px] font-bold flex-shrink-0">{i + 1}</span>
                <div className="flex-1 pb-5 border-b border-zinc-100">
                  <p className="text-[14px] font-bold text-[#0a0a0a] mb-1">{step.t}</p>
                  <p className="text-[13px] text-zinc-500 leading-relaxed">{step.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-6" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Podsumowanie kosztów</p>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Card className="border-zinc-100 shadow-none">
              <CardContent className="p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Miesiąc 1-2</p>
                <p className="text-[24px] font-black text-emerald-600">4 194 zł</p>
                <p className="text-[10px] text-zinc-400">−50% promocja</p>
              </CardContent>
            </Card>
            <Card className="border-zinc-100 shadow-none">
              <CardContent className="p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Od miesiąca 3</p>
                <p className="text-[24px] font-black text-[#0a0a0a]">8 388 zł</p>
                <p className="text-[10px] text-zinc-400">cena regularna</p>
              </CardContent>
            </Card>
            <Card className="border-zinc-100 shadow-none">
              <CardContent className="p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Restauracje</p>
                <p className="text-[24px] font-black text-[#0a0a0a]">6</p>
                <p className="text-[10px] text-zinc-400">12 lokalizacji</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0a0a0a] text-white p-5 flex items-center justify-between flex-shrink-0 mt-4">
          <div>
            <MysiteLogo size="small" color="#ffffff" />
            <p className="text-[10px] text-zinc-500 mt-1.5">Dokument poufny - mysite.ai &copy; 2026</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-zinc-500 mb-0.5">Porozmawiajmy o szczegółach</p>
            <p className="text-[13px] font-bold text-white mb-0.5">Tadeusz Skutkiewicz</p>
            <p className="text-[15px] font-bold text-white">t.skutkiewicz@mysite.ai</p>
            <p className="text-[12px] text-zinc-400">+48 884 686 786</p>
          </div>
        </div>
      </div>
    </div>
  );
}
