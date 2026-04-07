import Image from "next/image";
import Link from "next/link";

import { PrintPdfButton } from "./PrintPdfButton";

function NavLogo() {
  return (
    <svg width={117} height={28} viewBox="0 0 117 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-auto">
      <path d="M28.1247 4C28.7978 6.00815 30.3739 7.58426 32.382 8.2573C30.3739 8.93035 28.7978 10.5065 28.1247 12.5146C27.4517 10.5065 25.8756 8.93035 23.8674 8.2573C25.8756 7.58426 27.4517 6.00815 28.1247 4Z" fill="#0a0a0a"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M21.0292 9.67641C24.1642 9.67641 26.7056 12.2178 26.7056 15.3528V21.0292C26.7056 24.1642 24.1642 26.7056 21.0292 26.7056H9.67641C6.54141 26.7056 4 24.1642 4 21.0292V9.67641H21.0292ZM16.7719 12.5146C15.9882 12.5146 15.3528 13.15 15.3528 13.9337V18.191C15.3528 18.9748 15.9882 19.6101 16.7719 19.6101C17.5557 19.6101 18.191 18.9748 18.191 18.191V13.9337C18.191 13.15 17.5557 12.5146 16.7719 12.5146ZM22.4483 12.5146C21.6646 12.5146 21.0292 13.15 21.0292 13.9337V18.191C21.0292 18.9748 21.6646 19.6101 22.4483 19.6101C23.2321 19.6101 23.8674 18.9748 23.8674 18.191V13.9337C23.8674 13.15 23.2321 12.5146 22.4483 12.5146Z" fill="#0a0a0a"/>
      <path d="M66.5145 24.0905C65.6802 24.0905 64.9429 23.9709 64.3027 23.7316C63.6624 23.4923 63.1353 23.1431 62.7214 22.6839C62.314 22.2247 62.0488 21.6686 61.926 21.0154L64.2833 20.5691C64.432 21.1059 64.6939 21.5069 65.069 21.772C65.4506 22.0307 65.9486 22.1601 66.563 22.1601C67.1838 22.1601 67.6753 22.0372 68.0375 21.7914C68.4061 21.5392 68.5905 21.2288 68.5905 20.8601C68.5905 20.5497 68.4708 20.2943 68.2315 20.0938C67.9922 19.8868 67.6236 19.7284 67.1256 19.6184L65.2728 19.2207C64.2509 19.0008 63.4878 18.6386 62.9833 18.1342C62.4789 17.6297 62.2267 16.9798 62.2267 16.1843C62.2267 15.5117 62.411 14.9297 62.7796 14.4382C63.1483 13.9466 63.6592 13.5651 64.3124 13.2935C64.972 13.0218 65.7352 12.886 66.6018 12.886C67.4231 12.886 68.1281 13.0024 68.7166 13.2352C69.3116 13.4681 69.7901 13.7947 70.1523 14.215C70.5209 14.6289 70.7764 15.1172 70.9187 15.6799L68.6681 16.1261C68.5452 15.7445 68.3221 15.4244 67.9987 15.1657C67.6753 14.9006 67.2194 14.768 66.6309 14.768C66.0941 14.768 65.6446 14.8876 65.2825 15.1269C64.9268 15.3597 64.7489 15.6605 64.7489 16.0291C64.7489 16.346 64.8686 16.6079 65.1078 16.8149C65.3471 17.0218 65.7416 17.1835 66.2914 17.2999L68.1345 17.688C69.1628 17.9078 69.9259 18.2603 70.4239 18.7454C70.9219 19.2304 71.1709 19.8545 71.1709 20.6176C71.1709 21.3032 70.9736 21.9078 70.5791 22.4317C70.1846 22.9491 69.6349 23.3565 68.93 23.654C68.2315 23.945 67.4264 24.0905 66.5145 24.0905Z" fill="#0a0a0a"/>
      <path d="M72.5395 23.8674V13.0218H75.0617V23.8674H72.5395ZM72.491 11.4503V9.07357H75.1102V11.4503H72.491Z" fill="#0a0a0a"/>
      <path d="M94.7274 23.8674V21.0833H97.6085V23.8674H94.7274Z" fill="#0a0a0a"/>
      <path d="M102.717 24.0905C102.032 24.0905 101.414 23.9677 100.864 23.7219C100.314 23.4697 99.8811 23.1011 99.5642 22.616C99.2474 22.131 99.0889 21.5327 99.0889 20.8213C99.0889 20.207 99.2021 19.6993 99.4284 19.2983C99.6613 18.8973 99.9717 18.5772 100.36 18.3379C100.754 18.0986 101.197 17.9175 101.689 17.7947C102.18 17.6718 102.691 17.5845 103.221 17.5327C103.849 17.4616 104.36 17.4002 104.754 17.3484C105.149 17.2967 105.437 17.2126 105.618 17.0962C105.805 16.9798 105.899 16.7987 105.899 16.5529V16.5044C105.899 16.1487 105.828 15.848 105.686 15.6023C105.543 15.35 105.33 15.1593 105.045 15.0299C104.767 14.8941 104.421 14.8262 104.007 14.8262C103.587 14.8262 103.221 14.8909 102.911 15.0202C102.607 15.1496 102.358 15.3177 102.164 15.5247C101.97 15.7316 101.828 15.9547 101.737 16.194L99.3993 15.7187C99.6127 15.0784 99.9426 14.5513 100.389 14.1374C100.835 13.7171 101.365 13.4034 101.98 13.1964C102.601 12.9895 103.273 12.886 103.998 12.886C104.508 12.886 105.023 12.9475 105.54 13.0703C106.064 13.1867 106.542 13.3872 106.976 13.6718C107.409 13.9563 107.758 14.3379 108.023 14.8165C108.289 15.2951 108.421 15.8965 108.421 16.6209V23.8674H106.006V22.3735H105.909C105.747 22.6774 105.524 22.962 105.239 23.2272C104.961 23.4859 104.612 23.696 104.192 23.8577C103.778 24.0129 103.286 24.0905 102.717 24.0905ZM103.367 22.2183C103.891 22.2183 104.34 22.1148 104.715 21.9078C105.097 21.7009 105.391 21.4293 105.598 21.093C105.812 20.7502 105.918 20.3783 105.918 19.9774V18.6968C105.834 18.7615 105.692 18.823 105.491 18.8812C105.297 18.9394 105.078 18.9911 104.832 19.0364C104.593 19.0816 104.353 19.1205 104.114 19.1528C103.881 19.1851 103.684 19.211 103.522 19.2304C103.147 19.2821 102.808 19.3662 102.504 19.4826C102.2 19.599 101.96 19.7639 101.786 19.9774C101.618 20.1843 101.534 20.4559 101.534 20.7922C101.534 21.1027 101.611 21.3646 101.766 21.578C101.928 21.785 102.145 21.9434 102.416 22.0534C102.694 22.1633 103.011 22.2183 103.367 22.2183Z" fill="#0a0a0a"/>
      <path d="M110.304 23.8674V13.0218H112.826V23.8674H110.304ZM110.255 11.4503V9.07357H112.875V11.4503H110.255Z" fill="#0a0a0a"/>
      <path d="M52.3888 25.7688L51.7971 27.7381C51.9652 27.8092 52.198 27.8707 52.4955 27.9224C52.7995 27.9741 53.1293 28 53.485 28C54.1382 28 54.7041 27.8933 55.1827 27.6799C55.6612 27.4664 56.0654 27.1528 56.3953 26.7389C56.7251 26.3314 57 25.8399 57.2199 25.2643L61.8763 13.0218H59.2085L57.1617 18.92C56.9288 19.612 56.7251 20.3072 56.5505 21.0057C56.487 21.2571 56.4236 21.5107 56.3601 21.7665C56.3018 21.5107 56.2456 21.2571 56.1916 21.0057C56.0428 20.3137 55.852 19.6184 55.6192 18.92L53.6402 13.0218H50.9434L55.0372 23.9062L54.8819 24.595C54.7979 25.0089 54.6556 25.3226 54.4551 25.536C54.2546 25.7559 54.0056 25.8852 53.7081 25.924C53.4106 25.9693 53.0711 25.9434 52.6895 25.8464L52.3888 25.7688Z" fill="#0a0a0a"/>
      <path d="M80.4605 13.0218V10.4414H77.9382V13.0218H76.3958V15.0008H77.9382V21.0251C77.9382 21.9822 78.2163 22.7195 78.7725 23.2369C79.3287 23.7542 80.1274 24.0129 81.1686 24.0129C81.4338 24.0129 81.7119 23.9935 82.0029 23.9547C82.2939 23.9224 82.5785 23.8642 82.8566 23.7801L82.4589 21.8302C82.3424 21.8561 82.1872 21.8852 81.9932 21.9175C81.8057 21.9434 81.6537 21.9563 81.5373 21.9563C81.1557 21.9563 80.8808 21.8658 80.7127 21.6847C80.5445 21.4972 80.4605 21.2061 80.4605 20.8116V15.0008H82.5559V13.0218H80.4605Z" fill="#0a0a0a"/>
      <path d="M35.1399 13.0218V23.8674H37.6621V17.2223C37.6621 16.7373 37.7526 16.3298 37.9337 16C38.1148 15.6702 38.3573 15.4212 38.6613 15.253C38.9717 15.0849 39.3112 15.0008 39.6799 15.0008C40.2167 15.0008 40.6564 15.169 40.9992 15.5053C41.342 15.8351 41.5133 16.2749 41.5133 16.8246V23.8674H43.9774V17.0574C43.9774 16.65 44.055 16.2943 44.2102 15.9903C44.3719 15.6799 44.6015 15.4373 44.899 15.2627C45.1964 15.0881 45.5457 15.0008 45.9466 15.0008C46.464 15.0008 46.907 15.156 47.2757 15.4665C47.6443 15.7769 47.8286 16.2684 47.8286 16.941V23.8674H50.3509V16.5529C50.3509 15.7445 50.1989 15.0687 49.8949 14.5255C49.591 13.9757 49.1803 13.5586 48.6629 13.274C48.1455 12.9895 47.5602 12.8472 46.907 12.8472C46.3444 12.8472 45.8141 12.9572 45.3161 13.177C44.8246 13.3905 44.3977 13.7138 44.0356 14.1471C43.7865 14.446 43.5882 14.7988 43.4406 15.2055C43.2347 14.517 42.9383 13.9766 42.5513 13.5845C42.0728 13.093 41.4422 12.8472 40.6597 12.8472C40.1811 12.8472 39.7219 12.9475 39.2821 13.1479C38.8488 13.342 38.4673 13.6427 38.1374 14.0501C37.9118 14.3344 37.7271 14.677 37.5833 15.0779L37.5069 13.0218H35.1399Z" fill="#0a0a0a"/>
      <path d="M85.5445 23.4018C86.3335 23.861 87.2745 24.0905 88.3675 24.0905C89.1759 24.0905 89.8937 23.9709 90.5211 23.7316C91.1549 23.4859 91.6819 23.1463 92.1023 22.713C92.5227 22.2732 92.8202 21.7623 92.9948 21.1803L90.6763 20.7049C90.5663 21.0089 90.4014 21.2676 90.1815 21.481C89.9617 21.688 89.6997 21.8464 89.3958 21.9563C89.0983 22.0598 88.7652 22.1116 88.3966 22.1116C87.8404 22.1116 87.3521 21.9919 86.9317 21.7526C86.5114 21.5133 86.1848 21.1576 85.952 20.6855C85.7426 20.2609 85.6273 19.75 85.6063 19.1528H93.1597V18.3573C93.1597 17.4066 93.0271 16.5885 92.762 15.903C92.5033 15.211 92.1411 14.6419 91.6755 14.1956C91.2163 13.7494 90.686 13.4196 90.0845 13.2061C89.4895 12.9927 88.8622 12.886 88.2026 12.886C87.1678 12.886 86.2656 13.1253 85.496 13.6039C84.7329 14.076 84.1411 14.7324 83.7207 15.5732C83.3068 16.4139 83.0999 17.3937 83.0999 18.5125C83.0999 19.6443 83.3101 20.6273 83.7304 21.4616C84.1573 22.2959 84.762 22.9426 85.5445 23.4018ZM85.6159 17.4357C85.649 17.0283 85.7449 16.6532 85.9035 16.3104C86.1104 15.8707 86.4079 15.5214 86.7959 15.2627C87.184 14.9976 87.6561 14.865 88.2123 14.865C88.7684 14.865 89.2309 14.9943 89.5995 15.253C89.9746 15.5117 90.2559 15.8739 90.4435 16.3395C90.5773 16.6671 90.6633 17.0325 90.7017 17.4357H85.6159Z" fill="#0a0a0a"/>
    </svg>
  );
}

const displayClass = "[font-family:var(--font-global-tips-display),system-ui,sans-serif]";

function MysiteCta({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[15px] leading-relaxed text-[#5a5750] ${className}`}>
      Wejdź na{" "}
      <a
        href="https://mysite.ai"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#0a0a0a] underline decoration-[#c4c2bc] underline-offset-[3px]"
      >
        mysite.ai
      </a>{" "}
      i sprawdź.
    </p>
  );
}

export type GlobalTipsOnepagerVariant = "document" | "website" | "sales";

export function GlobalTipsOnepagerView({ variant }: { variant: GlobalTipsOnepagerVariant }) {
  const isDoc = variant === "document";
  const isSales = variant === "sales";
  const navBadgeWeb = isSales ? "Przykład dla sales" : "Global Tips";
  const sectionGrid = isDoc ? "mx-auto grid w-full max-w-full" : "mx-auto grid w-full max-w-[1100px]";
  const sectionBlock = isDoc ? "mx-auto w-full max-w-full" : "mx-auto w-full max-w-[1100px]";

  return (
    <div
      className={
        isDoc
          ? "global-tips-doc mx-auto min-h-screen max-w-[210mm] bg-white px-5 py-6 shadow-sm print:max-w-none print:px-2 print:py-3 print:shadow-none md:px-8 md:py-8"
          : "min-h-screen bg-white text-[#0a0a0a] antialiased"
      }
    >
      {isDoc ? (
        <div className="mb-6 flex flex-col gap-3 border-b border-[#e4e2de] pb-4 print:hidden sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 text-[12px] leading-relaxed text-[#9e9b95]">
            <p className="font-medium text-[#5a5750]">Pobranie jako plik PDF</p>
            <p className="mt-1">
              Kliknij przycisk obok albo użyj skrótu{" "}
              <kbd className="rounded border border-[#e4e2de] bg-[#f8f8f7] px-1.5 py-0.5 font-sans text-[11px] text-[#0a0a0a]">
                Ctrl
              </kbd>
              {" + "}
              <kbd className="rounded border border-[#e4e2de] bg-[#f8f8f7] px-1.5 py-0.5 font-sans text-[11px] text-[#0a0a0a]">
                P
              </kbd>
              {" (Windows) lub "}
              <kbd className="rounded border border-[#e4e2de] bg-[#f8f8f7] px-1.5 py-0.5 font-sans text-[11px] text-[#0a0a0a]">
                ⌘
              </kbd>
              {" + "}
              <kbd className="rounded border border-[#e4e2de] bg-[#f8f8f7] px-1.5 py-0.5 font-sans text-[11px] text-[#0a0a0a]">
                P
              </kbd>
              {" (Mac). W oknie drukowania wybierz „Zapisz jako PDF”."}
            </p>
            <p className="mt-2 text-[11px] text-[#9e9b95]">
              W Chrome i Edge włącz <span className="font-medium text-[#5a5750]">Grafika w tle</span>, żeby PDF miał kolory i szare tła jak na ekranie.
            </p>
            <p className="mt-2 text-[11px]">Global Tips · mysite.ai</p>
          </div>
          <PrintPdfButton />
        </div>
      ) : null}
      {/* NAV */}
      {isDoc ? (
        <nav className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e4e2de] pb-6 print:mb-4 print:break-inside-avoid print:pb-3">
          <Link href="/" className="flex items-center gap-2 no-underline print:text-black">
            <NavLogo />
          </Link>
          <span className="rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-3 py-1 text-xs font-medium text-[#5a5750]">
            Global Tips
          </span>
          <MysiteCta className="text-right text-[13px] sm:text-left" />
        </nav>
      ) : (
        <nav className="sticky top-0 z-[100] flex h-[60px] items-center justify-between border-b border-[#e4e2de] bg-white/90 px-5 backdrop-blur-md md:px-10">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <NavLogo />
          </Link>
          <span
            className={
              isSales
                ? "max-w-[min(100%,200px)] truncate rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-3 py-1 text-center text-[11px] font-medium leading-tight text-[#5a5750] sm:text-xs"
                : "hidden rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-3 py-1 text-xs font-medium text-[#5a5750] sm:inline"
            }
          >
            {navBadgeWeb}
          </span>
          <a
            href="https://mysite.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#0a0a0a] px-5 py-2 text-[13px] font-semibold text-white no-underline transition-opacity hover:opacity-80"
          >
            mysite.ai ↗
          </a>
        </nav>
      )}

      {/* HERO */}
      <div
        className={
          isDoc
            ? "mx-auto grid w-full grid-cols-1 items-center gap-10 py-4 print:grid-cols-2 print:gap-6 print:py-4 md:grid-cols-2 md:gap-12 md:py-8 lg:gap-16"
            : "mx-auto grid max-w-[1100px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-24"
        }
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-3 py-1.5 text-xs font-medium text-[#5a5750]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {isSales ? "Dla restauracji w Polsce" : "Dla restauracji w Polsce · Global Tips"}
          </div>
          <h1 className={`${displayClass} text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.1] tracking-tight`}>
            Każdy post na Insta może dać{" "}
            <span className="rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">150 zł</span> rachunek
          </h1>
          <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-[#5a5750]">
            <strong className="font-semibold text-[#0a0a0a]">mysite.ai</strong> pomaga restauracjom wykorzystać social media, reklamy i stronę www -
            aplikacja i AI ułatwiają pracę, a <strong className="font-semibold text-[#0a0a0a]">decyzje zostają u Was</strong>.
          </p>
          {isDoc ? (
            <div className="mt-9">
              <MysiteCta />
            </div>
          ) : (
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="https://mysite.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#0a0a0a] px-7 py-3.5 text-sm font-semibold text-white no-underline shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Sprawdź mysite.ai ↗
              </a>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4 rounded-[20px] border border-[#e4e2de] bg-[#f8f8f7] p-8 print:break-inside-avoid print:p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-3xl font-extrabold tracking-tight text-emerald-600">
                +30<span className="text-lg">%</span>
              </p>
              <p className="mt-1 text-xs text-[#5a5750]">więcej gości w 4 tygodnie</p>
            </div>
            <div className="rounded-xl border border-[#e4e2de] bg-white p-5">
              <p className="text-3xl font-extrabold tracking-tight">8h</p>
              <p className="mt-1 text-xs text-[#9e9b95]">oszczędność tygodniowo</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#e4e2de] bg-white p-5">
              <p className="text-3xl font-extrabold tracking-tight">2041</p>
              <p className="mt-1 text-xs text-[#9e9b95]">kliknięć w reklamy</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-3xl font-extrabold tracking-tight text-emerald-600">442</p>
              <p className="mt-1 text-xs text-[#5a5750]">nowe twarze</p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0a0a0a] p-5 text-[13px] leading-relaxed text-white">
            Posty, Meta Ads, strona z atrybucją i raporty - pomagamy zobaczyć, co przynosi rachunek, bez przejmowania kontroli nad marką.
          </div>
        </div>
      </div>

      {/* LOGOS */}
      <div className="border-y border-[#e4e2de] bg-[#f8f8f7] px-5 py-6 text-center md:px-10">
        <p className="mb-3.5 text-[11px] font-medium uppercase tracking-wider text-[#9e9b95]">Używają nas już</p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13px] font-semibold text-[#9e9b95]">
          {["Soto Sushi", "Restauracja Avangarda", "El Patron Food Hall", "White Bear Coffee", "Kreska Mąki", "Żywiec Pub"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </div>

      {/* 3 STEPS */}
      <div className="border-b border-[#e4e2de] bg-[#f8f8f7]">
        <div className={`${sectionBlock} px-5 py-20 md:px-10`}>
          <div className="mb-14 text-center">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-[#9e9b95]">Jak to działa</p>
            <h2 className={`${displayClass} mx-auto max-w-[720px] text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight`}>
              Trzy obszary, w których{" "}
              <span className="rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">pomagamy restauracji</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#5a5750]">
              Nie musicie być ekspertami od marketingu - dajemy narzędzia, AI i wsparcie, żebyście mogli działać szybciej i pewniej, bez oddawania decyzji „na outsourcing”.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#e4e2de] bg-[#e4e2de] print:grid-cols-3 md:grid-cols-3">
            {[
              {
                n: "1",
                title: "Postowanie",
                body: "AI podpowiada tematy i przygotowuje szkice grafik oraz tekstów - Ty zatwierdzasz i publikujesz (albo planujesz w kalendarzu). My nie „prowadzimy profilu za Ciebie”.",
                detail: "Facebook + Instagram · Twoja akceptacja · AI jako wsparcie",
              },
              {
                n: "2",
                title: "Reklamy i raporty",
                body: "Pomagamy skonfigurować i optymalizować kampanie Meta pod adres lokalu. Propozycje targetingu i budżetu - zawsze z Twoją decyzją, co uruchamiamy i na ile.",
                detail: "Meta Ads · rekomendacje AI · raporty, które coś znaczą",
              },
              {
                n: "3",
                title: "Strony www",
                body: "Wspieramy przy stronie z menu, rezerwacjami i śledzeniem konwersji z reklam - żebyście widzieli ścieżkę od kliknięcia do wizyty, bez gubienia kontekstu marki.",
                detail: "Atrybucja · analityka · Wasza treść, nasze wsparcie techniczne",
              },
            ].map((s) => (
              <div key={s.n} className="bg-white p-8 transition-shadow hover:relative hover:z-10 hover:shadow-lg md:first:rounded-l-2xl md:last:rounded-r-2xl">
                <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#e4e2de] text-[13px] font-bold text-[#9e9b95]">
                  {s.n}
                </div>
                <h3 className="mb-2.5 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#5a5750]">{s.body}</p>
                <p className="mt-2 text-xs text-[#9e9b95]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-0 border-t border-[#e4e2de]" />

      {/* FEATURE POSTING */}
      <section className={`${sectionGrid} grid-cols-1 items-center gap-12 px-5 py-24 print:grid-cols-2 print:gap-8 print:py-12 md:grid-cols-2 md:gap-20 md:px-10`}>
        <div className="print:break-inside-avoid">
          <span className="mb-5 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#5a5750]">
            Postowanie
          </span>
          <h2 className={`${displayClass} mb-4 text-[clamp(1.625rem,3vw,2.375rem)] font-semibold leading-tight tracking-tight`}>
            <span className="block">Zarządzaj social mediami</span>
            <span className="mt-1 inline-block whitespace-nowrap rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">
              z jednego miejsca
            </span>
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-[#5a5750]">
            AI pomaga przygotować grafiki ze zdjęć lokalu i szkice opisów - godziny publikacji i finalny kształt posta ustalacie Wy.
          </p>
          <ul className="flex flex-col gap-2.5 text-sm text-[#5a5750]">
            {[
              "Popraw zdjęcie jednym kliknięciem - kolory, klimat, retusz",
              "Banery i grafiki bez osobnego grafika",
              "Asystent podpowiada treść posta",
              "Kalendarz publikacji i automatyczne postowanie w wybranej przez Ciebie godzinie - spokój z harmonogramem",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <span className="font-bold text-[#0a0a0a]">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 items-start gap-0.5 overflow-hidden rounded-2xl border border-[#e4e2de] bg-[#0a0a0a] print:break-inside-avoid">
          <figure className="relative aspect-[9/16] w-full overflow-hidden">
            <Image
              src="/global-tips/post-przed.png"
              alt="Zdjęcie przed edycją w aplikacji"
              fill
              className="object-cover object-[50%_56%] scale-[1.12]"
              sizes="(max-width: 768px) 45vw, 275px"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-3 text-center text-[11px] font-medium text-white">
              Przed
            </figcaption>
          </figure>
          <figure className="relative aspect-[9/16] w-full overflow-hidden">
            <Image
              src="/global-tips/post-po.png"
              alt="Gotowy post po edycji"
              fill
              className="object-cover object-[50%_48%] scale-[1.12]"
              sizes="(max-width: 768px) 45vw, 275px"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-3 text-center text-[11px] font-medium text-white">
              Po
            </figcaption>
          </figure>
        </div>
      </section>

      <hr className="border-0 border-t border-[#e4e2de]" />

      {/* FEATURE ADS */}
      <section className={`${sectionGrid} grid-cols-1 items-center gap-12 px-5 py-24 print:grid-cols-2 print:gap-8 print:py-12 print:[direction:ltr] md:grid-cols-2 md:gap-20 md:px-10 md:[direction:rtl]`}>
        <div className="print:break-inside-avoid md:[direction:ltr]">
          <span className="mb-5 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#5a5750]">
            Reklamy i raporty
          </span>
          <h2 className={`${displayClass} mb-4 text-[clamp(1.625rem,3vw,2.375rem)] font-semibold leading-tight tracking-tight`}>
            Reklamy z{" "}
            <span className="rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">mądrym wsparciem</span>
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-[#5a5750]">
            AI wspiera optymalizację i podpowiada zmiany na podstawie danych z wielu restauracji - budżet i kluczowe decyzje strategiczne zawsze należą do Was.
          </p>
          <ul className="flex flex-col gap-2.5 text-sm text-[#5a5750]">
            {[
              "Strategie dopasowane do każdego adresu",
              "Hipertargetowanie w okolicy restauracji",
              "Propozycje optymalizacji - bez przymusu, zawsze możecie zmienić kierunek",
              "Cotygodniowy raport: wydatki, kliknięcia, wizyty",
              "Widoczność ścieżki od reklamy do rachunku",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <span className="font-bold text-[#0a0a0a]">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#e4e2de] bg-white print:break-inside-avoid md:[direction:ltr]">
          <div className="flex items-center gap-2 bg-[#0a0a0a] px-5 py-4 text-[13px] font-semibold text-white print:px-4 print:py-3">
            <span>📈</span> Tygodniowy raport · przykład
          </div>
          <div className="flex flex-col gap-3 p-5">
            <div className="overflow-hidden rounded-[10px] border border-[#f0efed] bg-[#f8f8f7]">
              {[
                { v: "2 147 zł", k: "Przychód z reklam" },
                { v: "483", k: "Kliknięcia", green: true },
                { v: "19 zł", k: "Wydano na ads" },
              ].map((x, i) => (
                <div
                  key={x.k}
                  className={`flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4 ${i > 0 ? "border-t border-[#ebe9e6]" : ""}`}
                >
                  <span className="min-w-0 flex-1 text-left text-[13px] font-medium leading-snug text-[#5a5750] sm:text-[14px]">
                    {x.k}
                  </span>
                  <span
                    className={`shrink-0 text-right text-lg font-extrabold tabular-nums tracking-tight sm:text-xl ${x.green ? "text-emerald-600" : "text-[#0a0a0a]"}`}
                  >
                    {x.v}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-[10px] border border-[#f0efed] bg-[#f8f8f7] px-4 py-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e4e2de] text-lg">📍</div>
              <div>
                <h4 className="text-[13px] font-semibold">Hipertargetowanie w okolicy</h4>
                <p className="mt-0.5 text-xs text-[#9e9b95]">AI dopasowuje grupy do osób blisko lokalu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-0 border-t border-[#e4e2de]" />

      {/* FEATURE WEB */}
      <section className={`${sectionGrid} grid-cols-1 items-center gap-12 px-5 py-24 print:grid-cols-2 print:gap-8 print:py-12 md:grid-cols-2 md:gap-20 md:px-10`}>
        <div className="print:break-inside-avoid">
          <span className="mb-5 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#5a5750]">
            Strony www
          </span>
          <h2 className={`${displayClass} mb-4 text-[clamp(1.625rem,3vw,2.375rem)] font-semibold leading-tight tracking-tight`}>
            Strony, które{" "}
            <span className="rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">pomagają zamienić kliknięcia</span> w gości
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-[#5a5750]">
            Pomagamy wdrożyć stronę z menu, rezerwacjami i śledzeniem kampanii - żebyście sami widzieli, skąd przyszedł gość i co kliknął.
          </p>
          <ul className="mb-6 flex flex-col gap-2.5 text-sm text-[#5a5750]">
            {[
              "Konwersje i źródła ruchu",
              "Integracja z Meta Ads",
              "Cotygodniowa analityka",
              "Wydarzenia i rezerwacje ze strony",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <span className="font-bold text-[#0a0a0a]">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href="https://sotosushi.pl" target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-[#0a0a0a] underline decoration-[#e4e2de] underline-offset-4">
              sotosushi.pl ↗
            </a>
            <a href="https://restauracja-awangarda-warszawa.pl" target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-[#0a0a0a] underline decoration-[#e4e2de] underline-offset-4">
              restauracja-awangarda-warszawa.pl ↗
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 print:break-inside-avoid">
          <div className="flex items-center gap-4 rounded-xl border border-[#e4e2de] bg-white p-4 md:p-5">
            <span className="text-2xl">🍣</span>
            <div>
              <h4 className="text-sm font-semibold">Soto Sushi</h4>
              <p className="mt-0.5 text-xs text-[#9e9b95]">Śledzenie rezerwacji i kampanii</p>
              <a href="https://sotosushi.pl" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-medium text-[#0a0a0a] underline decoration-[#e4e2de]">
                sotosushi.pl
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-[#e4e2de] bg-white p-4 md:p-5">
            <span className="text-2xl">🍽️</span>
            <div>
              <h4 className="text-sm font-semibold">Restauracja Avangarda</h4>
              <p className="mt-0.5 text-xs text-[#9e9b95]">Meta Ads + cotygodniowe raporty</p>
              <a href="https://restauracja-awangarda-warszawa.pl" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-medium text-[#0a0a0a] underline decoration-[#e4e2de]">
                restauracja-awangarda-warszawa.pl
              </a>
            </div>
          </div>
          <div className="rounded-xl bg-[#0a0a0a] p-5 text-white">
            <h4 className="mb-3 text-sm font-semibold">📊 Cotygodniowe raporty</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { v: "5 670", k: "odwiedzin/tydz." },
                { v: "2 041", k: "kliknięć w ads" },
                { v: "434 zł", k: "za 1000 kliknięć" },
                { v: "40%", k: "wzrost wizyt" },
              ].map((m) => (
                <div key={m.k} className="rounded-lg bg-white/10 px-3 py-3 text-center">
                  <p className="text-lg font-extrabold">{m.v}</p>
                  <p className="mt-0.5 text-[11px] text-white/50">{m.k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {!isSales ? (
        <>
          {/* PROMO GLOBALTIPS */}
          <section className="border-t border-emerald-200/80 bg-gradient-to-b from-emerald-50 to-[#f0fdf4] px-5 py-14 print:break-inside-avoid md:px-10 md:py-16">
            <div className="mx-auto max-w-[720px] text-center print:break-inside-avoid">
              <span className="mb-4 inline-block rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                Oferta Global Tips
              </span>
              <h2 className={`${displayClass} text-[clamp(1.5rem,3.5vw,2rem)] font-semibold leading-tight tracking-tight text-[#0a0a0a]`}>
                Pierwszy miesiąc <span className="whitespace-nowrap">za darmo</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#5a5750]">
                Podaj kod przy kontakcie z nami lub rejestracji - obniżymy pierwszy miesiąc do 0 zł.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <div className="w-full max-w-sm rounded-xl border-2 border-dashed border-emerald-300 bg-white px-6 py-4 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9e9b95]">Kod rabatowy</p>
                  <p className="mt-1 font-mono text-2xl font-bold tracking-[0.2em] text-[#0a0a0a] sm:text-3xl">GLOBALTIPS</p>
                </div>
              </div>
              {isDoc ? (
                <div className="mt-8 flex justify-center">
                  <MysiteCta className="text-center" />
                </div>
              ) : (
                <a
                  href="https://mysite.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center rounded-[10px] bg-[#0a0a0a] px-8 py-3.5 text-sm font-semibold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Skorzystaj na mysite.ai ↗
                </a>
              )}
            </div>
          </section>
        </>
      ) : null}

      {/* PRICING */}
      <div className="border-t border-[#e4e2de] bg-[#f8f8f7]">
        <div className={`${sectionBlock} px-5 py-20 md:px-10`}>
          <div className="mb-12 text-center">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-[#9e9b95]">Cennik</p>
            <h2 className={`${displayClass} text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-tight`}>
              Wybierz plan dla restauracji
            </h2>
            <p className="mt-2 text-[15px] text-[#5a5750]">Zobowiązanie 12 miesięcy · płatność miesięczna</p>
            {isDoc ? (
              <div className="mx-auto mt-6 max-w-md">
                <MysiteCta className="text-center" />
              </div>
            ) : null}
          </div>

          <div className="mb-12 grid grid-cols-1 gap-5 print:grid-cols-3 print:gap-3 md:grid-cols-3">
            {/* Pro Lite */}
            <div className="flex flex-col rounded-2xl border border-[#e4e2de] bg-white p-7 print:break-inside-avoid print:p-4 md:p-8">
              <div className="mb-6">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold">Pro Lite</span>
                  <span className="rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-2.5 py-0.5 text-[11px] font-semibold text-[#5a5750]">
                    1 lokal
                  </span>
                </div>
                <p className="mb-5 text-[13px] leading-snug text-[#9e9b95]">Jedna restauracja pod jednym adresem.</p>
                <div className="text-red-500 line-through">499 zł</div>
                <div className="text-4xl font-extrabold tracking-tight">
                  429 zł <span className="text-sm font-normal text-[#9e9b95]">/miesiąc</span>
                </div>
                <p className="mt-1 text-xs text-[#9e9b95]">Płatność miesięczna, zobowiązanie 12 mies.</p>
              </div>
              {!isDoc ? (
                <a
                  href="https://mysite.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 block rounded-[10px] bg-[#0a0a0a] py-3 text-center text-sm font-semibold text-white no-underline hover:opacity-90"
                >
                  Skontaktuj się z nami
                </a>
              ) : null}
              <ul className="flex flex-1 flex-col gap-2 text-[13px] text-[#5a5750]">
                {["Posty na Facebooku i Instagramie", "Popraw zdjęcie jednym kliknięciem", "Grafiki i banery z AI", "Asystent do tekstu postów", "Kalendarz publikacji", "Reklamy Meta"].map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="font-bold text-[#0a0a0a]">✓</span>
                    {f}
                  </li>
                ))}
                <li className="flex gap-2 text-red-500">
                  <span className="font-bold">!</span>
                  Limit: 20 postów / mc
                </li>
                <li className="flex gap-2 text-red-500">
                  <span className="font-bold">!</span>
                  Tylko 1 lokal
                </li>
              </ul>
            </div>

            {/* Pro Unlimited */}
            <div className="relative flex flex-col rounded-2xl border-2 border-[#0a0a0a] bg-white p-7 shadow-xl print:break-inside-avoid print:p-4 md:p-8">
              <div className="mb-6">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold">Pro Unlimited</span>
                  <span className="rounded-full bg-[#0a0a0a] px-2.5 py-0.5 text-[11px] font-semibold text-white">Popularny</span>
                </div>
                <p className="mb-5 text-[13px] leading-snug text-[#9e9b95]">Social bez limitów, kilka lokali, reklamy per adres.</p>
                <div className="text-red-500 line-through">899 zł</div>
                <div className="text-4xl font-extrabold tracking-tight">
                  799 zł <span className="text-sm font-normal text-[#9e9b95]">/miesiąc</span>
                </div>
                <p className="mt-1 text-xs text-[#9e9b95]">Płatność miesięczna, zobowiązanie 12 mies.</p>
              </div>
              {!isDoc ? (
                <a
                  href="https://mysite.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 block rounded-[10px] bg-[#0a0a0a] py-3 text-center text-sm font-semibold text-white no-underline hover:opacity-90"
                >
                  Skontaktuj się z nami
                </a>
              ) : null}
              <ul className="flex flex-1 flex-col gap-2 text-[13px] text-[#5a5750]">
                {["Wszystko z Pro Lite, plus:", "Nielimitowany dostęp", "Kilka profili FB/IG", "Strategie reklam per lokal", "Asystent prowadzi Cię krok po kroku", "Wsparcie specjalisty", "Moderacja komentarzy (wkrótce)"].map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="font-bold text-[#0a0a0a]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Concierge */}
            <div className="flex flex-col rounded-2xl border border-[#e4e2de] bg-white p-7 print:break-inside-avoid print:p-4 md:p-8">
              <div className="mb-6">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold">Concierge</span>
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">Premium</span>
                </div>
                <p className="mb-5 text-[13px] leading-snug text-[#9e9b95]">Największe wsparcie: zespół przygotowuje materiały i kampanie - każdy krok do Waszej akceptacji.</p>
                <div className="text-red-500 line-through">1 799 zł</div>
                <div className="text-4xl font-extrabold tracking-tight">
                  1 299 zł <span className="text-sm font-normal text-[#9e9b95]">/miesiąc</span>
                </div>
                <p className="mt-1 text-xs text-[#9e9b95]">Płatność miesięczna, zobowiązanie 12 mies.</p>
              </div>
              {!isDoc ? (
                <a
                  href="https://mysite.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 block rounded-[10px] bg-[#0a0a0a] py-3 text-center text-sm font-semibold text-white no-underline hover:opacity-90"
                >
                  Skontaktuj się z nami
                </a>
              ) : null}
              <ul className="flex flex-1 flex-col gap-2 text-[13px] text-[#5a5750]">
                {["Wszystko z Pro Unlimited, plus:", "Opiekun + specjalista od reklam", "15 propozycji postów / mc - Ty zatwierdzasz", "Możliwość kolejnych lokali", "Wsparcie przy stronie w pakiecie", "Wsparcie przy sesji zdjęciowej w pakiecie", "Raporty i rekomendacje - decyzje u Ciebie"].map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="font-bold text-[#0a0a0a]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mb-5 text-center text-xl font-bold tracking-tight">Masz więcej lokali? Potrzebujesz więcej?</h3>
          <div className="grid grid-cols-1 gap-3.5 print:grid-cols-2 md:grid-cols-2">
            {[
              {
                title: "Dodatkowy Facebook + Instagram",
                desc: "Drugi lokal z osobną stroną na FB i IG.",
                rows: [
                  { l: "Pro Unlimited", old: "199 zł", new: "149 zł/msc" },
                  { l: "Concierge", old: "399 zł", new: "299 zł/msc" },
                ],
              },
              {
                title: "Reklamy na kolejny lokal",
                desc: "Więcej adresów pod jednym kontem - osobne strategie reklam.",
                rows: [
                  { l: "Pro Unlimited", old: "99 zł", new: "79 zł/msc" },
                  { l: "Concierge", old: "149 zł", new: "99 zł/msc" },
                ],
              },
              {
                title: "Strona internetowa",
                desc: "Nowa strona albo podłączenie śledzenia do istniejącej.",
                rows: [
                  { l: "Nowa strona - od zera", old: "149 zł", new: "99 zł/msc" },
                  { l: "Nowa strona - szybka opcja", old: "99 zł", new: "79 zł/msc" },
                  { l: "Mam stronę - śledzenie", old: "49 zł", new: "29 zł/msc" },
                ],
              },
              {
                title: "Zdjęcia lokalu i dań",
                desc: "Opcja wsparcia przy profesjonalnej sesji u Was.",
                rows: [
                  { l: "Sesja co 3 miesiące", old: "129 zł", new: "99 zł/msc" },
                  { l: "Jednorazowa sesja", old: "499 zł", new: "299 zł" },
                ],
              },
            ].map((card) => (
              <div key={card.title} className="flex gap-3.5 rounded-xl border border-[#e4e2de] bg-white p-5 md:p-6">
                <span className="text-xl" aria-hidden>＋</span>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold">{card.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#9e9b95]">{card.desc}</p>
                  <div className="mt-3 flex flex-col gap-1">
                    {card.rows.map((r) => (
                      <div key={r.l} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#5a5750]">{r.l}</span>
                        <div className="shrink-0 text-right">
                          <span className="mr-1 text-red-500 line-through">{r.old}</span>
                          <span className="text-[13px] font-semibold text-[#0a0a0a]">{r.new}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER - no partner CTAs */}
      {isDoc ? (
        <footer className="mt-12 flex flex-col gap-3 border-t border-[#e4e2de] pt-8 print:mt-8 print:pt-6">
          <p className="text-[13px] text-[#9e9b95]">© 2026 mysite.ai · materiał dla Global Tips</p>
          <MysiteCta className="text-[13px]" />
        </footer>
      ) : (
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e2de] px-5 py-8 md:px-10">
          <p className="text-[13px] text-[#9e9b95]">
            © 2026 mysite.ai · {isSales ? "przykład materiału dla zespołu sprzedaży" : "materiał dla Global Tips"}
          </p>
          <a
            href="https://mysite.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-semibold text-[#0a0a0a] no-underline hover:underline"
          >
            mysite.ai ↗
          </a>
        </footer>
      )}
    </div>
  );
}
