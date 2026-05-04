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

export default function RestaumaticPartnershipPage() {
  return (
    <div className="min-h-screen bg-zinc-100 py-10 flex flex-col items-center gap-10 font-sans print-wrapper">
      <div className="no-print fixed top-6 right-6 z-50">
        <button className="bg-[#0a0a0a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-800 transition-colors cursor-pointer" id="printBtn">Drukuj / Zapisz PDF</button>
        <script dangerouslySetInnerHTML={{ __html: `document.getElementById('printBtn').addEventListener('click', function() { window.print(); })` }} />
      </div>

      {/* ===== PAGE 1 - Strona tytułowa ===== */}
      <div className="a4-page">
        <PageHeader pageNum={1} totalPages={4} />
        <div className="flex-1 flex flex-col">

          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Propozycja współpracy</p>
            <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-tight text-[#0a0a0a] mb-6">
              mysite.ai x Restaumatic
            </h1>
            <p className="text-[15px] text-zinc-600 leading-relaxed max-w-[440px]">
              Dwa obszary współpracy: integracja narzędzia do kreacji marketingowych w Panelu Administracyjnym restauracji oraz oferta dla agencji Restaumatic.
            </p>
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-8" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Dwa tematy</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="rounded-2xl bg-[#0a0a0a] text-white p-6">
              <p className="text-[11px] uppercase tracking-[0.15em] text-zinc-500 font-semibold mb-3">Temat 1 - Integracja</p>
              <p className="text-[16px] font-bold mb-2">Narzędzie w Panelu Administracyjnym</p>
              <p className="text-[12px] text-zinc-400 leading-relaxed mb-4">
                Narzędzie do generowania kreacji marketingowych zaimplementowane w Panelu Administracyjnym strony WWW restauracji. Restaurator sam generuje treści i publikuje na Facebooku i/lub Instagramie.
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <span className="text-[11px] text-zinc-500">Osoby:</span>
                <span className="text-[12px] font-semibold text-white">Michał Kozakiewicz, Marek Skubacz</span>
              </div>
            </div>
            <div className="rounded-2xl border-2 border-[#0a0a0a] p-6">
              <p className="text-[11px] uppercase tracking-[0.15em] text-zinc-400 font-semibold mb-3">Temat 2 - Oferta agencyjna</p>
              <p className="text-[16px] font-bold text-[#0a0a0a] mb-2">Pakiet dla agencji Restaumatic</p>
              <p className="text-[12px] text-zinc-500 leading-relaxed mb-4">
                Dwie opcje cenowe: sama aplikacja (posty + publikacja) lub aplikacja z modułem reklamowym (ads). Elastyczny model rozliczenia per partner.
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-zinc-200">
                <span className="text-[11px] text-zinc-400">Osoba:</span>
                <span className="text-[12px] font-semibold text-[#0a0a0a]">Wiktoria Brudek</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Cel od Marka Skubacza</p>

          <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-5">
            <p className="text-[14px] text-zinc-700 leading-relaxed italic">
              &ldquo;Wasze narzędzie do generowania kreacji marketingowych jest zaimplementowane w Panelu Administracyjnym strony WWW restauracji. Dzięki temu narzędziu restaurator sam może wygenerować treści i opublikować na Fb i/lub Insta.&rdquo;
            </p>
            <p className="text-[11px] text-zinc-400 mt-3 font-medium">- Marek Skubacz</p>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 2 - Integracja ===== */}
      <div className="a4-page">
        <PageHeader pageNum={2} totalPages={4} />
        <div className="flex-1 flex flex-col">

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Temat 1 - Integracja</p>
          <h2 className="text-[24px] font-extrabold text-[#0a0a0a] leading-tight mb-3">Narzędzie do kreacji marketingowych<br />w Panelu Administracyjnym</h2>
          <p className="text-[13px] text-zinc-600 leading-relaxed mb-8">
            Restaurator korzystający z systemu Restaumatic ma bezpośredni dostęp do generatora treści marketingowych - bez opuszczania Panelu Administracyjnego.
          </p>

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Jak to działa</p>

          <div className="space-y-4 mb-8">
            {[
              {
                n: "01",
                t: "Restaurator otwiera panel marketingowy",
                d: "W Panelu Administracyjnym strony WWW restauracji pojawia się nowa sekcja - generator kreacji marketingowych powered by mysite.ai.",
              },
              {
                n: "02",
                t: "AI generuje treści dopasowane do lokalu",
                d: "Na podstawie danych restauracji (menu, lokalizacja, styl) AI tworzy gotowe posty - tekst, grafiki i sugerowane hashtagi.",
              },
              {
                n: "03",
                t: "Restaurator edytuje i publikuje",
                d: "Restaurator może edytować wygenerowane treści i jednym kliknięciem opublikować na Facebooku i/lub Instagramie.",
              },
              {
                n: "04",
                t: "AI asystent pomaga w całym procesie",
                d: "Wbudowany AI asystent podpowiada, odpowiada na pytania i prowadzi restauratora przez proces tworzenia i publikacji postów.",
              },
            ].map((item) => (
              <div key={item.n} className="flex items-start gap-4">
                <span className="text-[13px] font-black text-zinc-300 pt-0.5 flex-shrink-0 w-6">{item.n}</span>
                <div className="flex-1 pb-4 border-b border-zinc-100">
                  <p className="text-[14px] font-bold text-[#0a0a0a] mb-1">{item.t}</p>
                  <p className="text-[13px] text-zinc-500 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-6" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Kolejne kroki - integracja</p>

          <div className="grid grid-cols-3 gap-3">
            {[
              {
                step: "1",
                title: "Prototyp integracji",
                desc: "Wracamy z prototypem w połowie tygodnia",
              },
              {
                step: "2",
                title: "Spotkanie",
                desc: "Ustalamy spotkanie i omawiamy szczegóły techniczne",
              },
              {
                step: "3",
                title: "Wdrożenie pilotowe",
                desc: "Testujemy integrację na wybranych restauracjach",
              },
            ].map((item) => (
              <Card key={item.step} className="border-zinc-100 shadow-none">
                <CardContent className="p-4">
                  <span className="text-[28px] font-black text-zinc-200 block mb-1">{item.step}</span>
                  <p className="text-[13px] font-bold text-[#0a0a0a] mb-1">{item.title}</p>
                  <p className="text-[11px] text-zinc-500 leading-snug">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 3 - Oferta dla agencji ===== */}
      <div className="a4-page">
        <PageHeader pageNum={3} totalPages={4} />
        <div className="flex-1 flex flex-col">

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Temat 2 - Oferta dla Wiktorii Brudek</p>
          <h2 className="text-[24px] font-extrabold text-[#0a0a0a] leading-tight mb-3">Dwie opcje dla agencji Restaumatic</h2>
          <p className="text-[13px] text-zinc-600 leading-relaxed mb-6">
            Elastyczny model - wybierz wariant, który najlepiej pasuje do Waszych potrzeb. Każda opcja zawiera pełny dostęp do platformy mysite.ai.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border-2 border-[#0a0a0a] p-5 flex flex-col">
              <p className="text-[11px] uppercase tracking-[0.15em] text-zinc-400 font-semibold mb-2">Opcja 1</p>
              <h3 className="text-[18px] font-extrabold text-[#0a0a0a] leading-tight mb-2">Aplikacja<br />Posty + Publikacja</h3>
              <p className="text-[12px] text-zinc-500 leading-relaxed mb-4">
                Pakiet Pro Unlimited - tworzenie postów, generowanie kreacji AI i publikacja na Facebooku oraz Instagramie.
              </p>
              <div className="mt-auto">
                <div className="rounded-xl bg-zinc-50 p-4 mb-3">
                  <p className="text-[11px] text-zinc-400 font-medium mb-1">Opłata miesięczna</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[28px] font-black text-[#0a0a0a]">799</span>
                    <span className="text-[13px] font-medium text-zinc-500">PLN</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">pakiet bazowy</p>
                </div>
                <div className="rounded-xl bg-zinc-50 p-4 mb-3">
                  <p className="text-[11px] text-zinc-400 font-medium mb-1">Za każdego partnera</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[28px] font-black text-[#0a0a0a]">79</span>
                    <span className="text-[13px] font-medium text-zinc-500">PLN / msc</span>
                  </div>
                </div>
                <div className="rounded-xl bg-[#0a0a0a] text-white p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500 text-white px-2 py-0.5 rounded-full">Promocja</span>
                    <span className="text-[11px] text-zinc-400">na start</span>
                  </div>
                  <p className="text-[22px] font-black leading-tight">−50% przez 3 miesiące</p>
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500">Pakiet bazowy</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] text-zinc-600 line-through">799 PLN</span>
                        <span className="text-[13px] font-bold text-emerald-400">399 PLN</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500">Za partnera</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] text-zinc-600 line-through">79 PLN</span>
                        <span className="text-[13px] font-bold text-emerald-400">39 PLN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a0a0a] text-white p-5 flex flex-col">
              <p className="text-[11px] uppercase tracking-[0.15em] text-zinc-500 font-semibold mb-2">Opcja 2</p>
              <h3 className="text-[18px] font-extrabold text-white leading-tight mb-2">Aplikacja + Ads</h3>
              <p className="text-[12px] text-zinc-400 leading-relaxed mb-4">
                Wszystko z Opcji 1 plus moduł reklamowy - zarządzanie kampaniami płatnymi na Facebooku i Instagramie dla partnerów.
              </p>
              <div className="mt-auto">
                <div className="rounded-xl bg-white/10 p-4 mb-3">
                  <p className="text-[11px] text-zinc-500 font-medium mb-1">Opłata miesięczna</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[28px] font-black text-white">799</span>
                    <span className="text-[13px] font-medium text-zinc-400">PLN</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">pakiet bazowy</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4 mb-3">
                  <p className="text-[11px] text-zinc-500 font-medium mb-1">Za każdego partnera</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[28px] font-black text-white">179</span>
                    <span className="text-[13px] font-medium text-zinc-400">PLN / msc</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">79 PLN aplikacja + 100 PLN moduł ads</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-[12px] font-bold text-white mb-1">Pierwsze kroki</p>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Najpierw testy - połączymy Was z odpowiednią osobą od nas, a po testach decyzja o wdrożeniu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Co zyskujecie</p>
          <div className="grid grid-cols-4 gap-3 mb-5">
            {[
              ["Nieograniczone posty", "Twórzcie tyle treści ile potrzebujecie - bez limitu"],
              ["Publikacja FB + IG", "Jeden klik - post ląduje na Facebooku, Instagramie lub obu"],
              ["Panel dla wszystkich partnerów", "Jeden dashboard - pełna kontrola nad wszystkimi kontami"],
              ["AI generuje kreacje", "Teksty, grafiki i hashtagi dopasowane do każdego lokalu"],
            ].map(([title, desc], i) => (
              <div key={i} className="rounded-xl bg-zinc-50 border border-zinc-100 p-3.5">
                <p className="text-[12px] font-bold text-[#0a0a0a] mb-1">{title}</p>
                <p className="text-[10px] text-zinc-500 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 4 - Nowości + Roadmapa + Kontakt ===== */}
      <div className="a4-page">
        <PageHeader pageNum={4} totalPages={4} />
        <div className="flex-1 flex flex-col">

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Co nowego od ostatniego spotkania</p>
          <h2 className="text-[24px] font-extrabold text-[#0a0a0a] leading-tight mb-6">Nowości i roadmapa</h2>

          <div className="space-y-3 mb-8">
            {[
              {
                status: "Dostępne",
                color: "bg-emerald-100 text-emerald-700",
                title: "Rozwijalna lista partnerów",
                desc: "Wszyscy partnerzy przypisani do Waszego konta widoczni w jednym panelu - bez limitu.",
              },
              {
                status: "Dostępne",
                color: "bg-emerald-100 text-emerald-700",
                title: "Publikacja na wybrane platformy",
                desc: "Możliwość publikacji tylko na Facebooku, tylko na Instagramie lub na obu platformach jednocześnie.",
              },
              {
                status: "Za tydzień",
                color: "bg-amber-100 text-amber-700",
                title: "AI Asystent - pierwsza wersja",
                desc: "Wbudowany asystent AI, który pomaga w tworzeniu postów i obsłudze całego narzędzia. Podpowiada, odpowiada na pytania, prowadzi przez proces.",
              },
              {
                status: "Za 3 tygodnie",
                color: "bg-blue-100 text-blue-700",
                title: "Filmiki i Reelsy",
                desc: "Opcja wrzucania filmików (Reels) - rozszerzenie formatu treści o wideo, kluczowy format na Instagramie i Facebooku.",
              },
            ].map((item, i) => (
              <div key={i} className="rounded-xl bg-zinc-50 border border-zinc-100 p-4 flex items-start gap-4">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex-shrink-0 ${item.color}`}>
                  {item.status}
                </span>
                <div className="flex-1">
                  <p className="text-[14px] font-bold text-[#0a0a0a] mb-0.5">{item.title}</p>
                  <p className="text-[12px] text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-10 h-[3px] bg-[#0a0a0a] rounded-full mb-5" />

          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-4">Kolejne kroki</p>
          <div className="grid grid-cols-4 gap-3">
            {[
              "Prototyp integracji - połowa tygodnia",
              "Spotkanie z Michałem Kozakiewiczem i Markiem",
              "Testy modułu ads z Wiktorią",
              "Wdrożenie i start współpracy",
            ].map((item, i) => (
              <Card key={i} className="border-zinc-100 shadow-none">
                <CardContent className="p-3.5">
                  <span className="text-[24px] font-black text-zinc-200 block mb-1">{i + 1}</span>
                  <p className="text-[11px] text-zinc-600 leading-snug">{item}</p>
                </CardContent>
              </Card>
            ))}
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
