"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import MermaidDiagram from "@/components/mermaid-diagram";

function MysiteLogo({ size = "default" }: { size?: "default" | "small" }) {
  const w = size === "small" ? 93 : 117;
  const h = size === "small" ? 29 : 36;
  return (
    <svg width={w} height={h} viewBox="0 0 117 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28.1247 4C28.7978 6.00815 30.3739 7.58426 32.382 8.2573C30.3739 8.93035 28.7978 10.5065 28.1247 12.5146C27.4517 10.5065 25.8756 8.93035 23.8674 8.2573C25.8756 7.58426 27.4517 6.00815 28.1247 4Z" fill="#171717"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M21.0292 9.67641C24.1642 9.67641 26.7056 12.2178 26.7056 15.3528V21.0292C26.7056 24.1642 24.1642 26.7056 21.0292 26.7056H9.67641C6.54141 26.7056 4 24.1642 4 21.0292V9.67641H21.0292ZM16.7719 12.5146C15.9882 12.5146 15.3528 13.15 15.3528 13.9337V18.191C15.3528 18.9748 15.9882 19.6101 16.7719 19.6101C17.5557 19.6101 18.191 18.9748 18.191 18.191V13.9337C18.191 13.15 17.5557 12.5146 16.7719 12.5146ZM22.4483 12.5146C21.6646 12.5146 21.0292 13.15 21.0292 13.9337V18.191C21.0292 18.9748 21.6646 19.6101 22.4483 19.6101C23.2321 19.6101 23.8674 18.9748 23.8674 18.191V13.9337C23.8674 13.15 23.2321 12.5146 22.4483 12.5146Z" fill="#171717"/>
      <path d="M66.5145 24.0905C65.6802 24.0905 64.9429 23.9709 64.3027 23.7316C63.6624 23.4923 63.1353 23.1431 62.7214 22.6839C62.314 22.2247 62.0488 21.6686 61.926 21.0154L64.2833 20.5691C64.432 21.1059 64.6939 21.5069 65.069 21.772C65.4506 22.0307 65.9486 22.1601 66.563 22.1601C67.1838 22.1601 67.6753 22.0372 68.0375 21.7914C68.4061 21.5392 68.5905 21.2288 68.5905 20.8601C68.5905 20.5497 68.4708 20.2943 68.2315 20.0938C67.9922 19.8868 67.6236 19.7284 67.1256 19.6184L65.2728 19.2207C64.2509 19.0008 63.4878 18.6386 62.9833 18.1342C62.4789 17.6297 62.2267 16.9798 62.2267 16.1843C62.2267 15.5117 62.411 14.9297 62.7796 14.4382C63.1483 13.9466 63.6592 13.5651 64.3124 13.2935C64.972 13.0218 65.7352 12.886 66.6018 12.886C67.4231 12.886 68.1281 13.0024 68.7166 13.2352C69.3116 13.4681 69.7901 13.7947 70.1523 14.215C70.5209 14.6289 70.7764 15.1172 70.9187 15.6799L68.6681 16.1261C68.5452 15.7445 68.3221 15.4244 67.9987 15.1657C67.6753 14.9006 67.2194 14.768 66.6309 14.768C66.0941 14.768 65.6446 14.8876 65.2825 15.1269C64.9268 15.3597 64.7489 15.6605 64.7489 16.0291C64.7489 16.346 64.8686 16.6079 65.1078 16.8149C65.3471 17.0218 65.7416 17.1835 66.2914 17.2999L68.1345 17.688C69.1628 17.9078 69.9259 18.2603 70.4239 18.7454C70.9219 19.2304 71.1709 19.8545 71.1709 20.6176C71.1709 21.3032 70.9736 21.9078 70.5791 22.4317C70.1846 22.9491 69.6349 23.3565 68.93 23.654C68.2315 23.945 67.4264 24.0905 66.5145 24.0905Z" fill="#171717"/>
      <path d="M72.5395 23.8674V13.0218H75.0617V23.8674H72.5395ZM72.491 11.4503V9.07357H75.1102V11.4503H72.491Z" fill="#171717"/>
      <path d="M94.7274 23.8674V21.0833H97.6085V23.8674H94.7274Z" fill="#171717"/>
      <path d="M102.717 24.0905C102.032 24.0905 101.414 23.9677 100.864 23.7219C100.314 23.4697 99.8811 23.1011 99.5642 22.616C99.2474 22.131 99.0889 21.5327 99.0889 20.8213C99.0889 20.207 99.2021 19.6993 99.4284 19.2983C99.6613 18.8973 99.9717 18.5772 100.36 18.3379C100.754 18.0986 101.197 17.9175 101.689 17.7947C102.18 17.6718 102.691 17.5845 103.221 17.5327C103.849 17.4616 104.36 17.4002 104.754 17.3484C105.149 17.2967 105.437 17.2126 105.618 17.0962C105.805 16.9798 105.899 16.7987 105.899 16.5529V16.5044C105.899 16.1487 105.828 15.848 105.686 15.6023C105.543 15.35 105.33 15.1593 105.045 15.0299C104.767 14.8941 104.421 14.8262 104.007 14.8262C103.587 14.8262 103.221 14.8909 102.911 15.0202C102.607 15.1496 102.358 15.3177 102.164 15.5247C101.97 15.7316 101.828 15.9547 101.737 16.194L99.3993 15.7187C99.6127 15.0784 99.9426 14.5513 100.389 14.1374C100.835 13.7171 101.365 13.4034 101.98 13.1964C102.601 12.9895 103.273 12.886 103.998 12.886C104.508 12.886 105.023 12.9475 105.54 13.0703C106.064 13.1867 106.542 13.3872 106.976 13.6718C107.409 13.9563 107.758 14.3379 108.023 14.8165C108.289 15.2951 108.421 15.8965 108.421 16.6209V23.8674H106.006V22.3735H105.909C105.747 22.6774 105.524 22.962 105.239 23.2272C104.961 23.4859 104.612 23.696 104.192 23.8577C103.778 24.0129 103.286 24.0905 102.717 24.0905ZM103.367 22.2183C103.891 22.2183 104.34 22.1148 104.715 21.9078C105.097 21.7009 105.391 21.4293 105.598 21.093C105.812 20.7502 105.918 20.3783 105.918 19.9774V18.6968C105.834 18.7615 105.692 18.823 105.491 18.8812C105.297 18.9394 105.078 18.9911 104.832 19.0364C104.593 19.0816 104.353 19.1205 104.114 19.1528C103.881 19.1851 103.684 19.211 103.522 19.2304C103.147 19.2821 102.808 19.3662 102.504 19.4826C102.2 19.599 101.96 19.7639 101.786 19.9774C101.618 20.1843 101.534 20.4559 101.534 20.7922C101.534 21.1027 101.611 21.3646 101.766 21.578C101.928 21.785 102.145 21.9434 102.416 22.0534C102.694 22.1633 103.011 22.2183 103.367 22.2183Z" fill="#171717"/>
      <path d="M110.304 23.8674V13.0218H112.826V23.8674H110.304ZM110.255 11.4503V9.07357H112.875V11.4503H110.255Z" fill="#171717"/>
      <path d="M52.3888 25.7688L51.7971 27.7381C51.9652 27.8092 52.198 27.8707 52.4955 27.9224C52.7995 27.9741 53.1293 28 53.485 28C54.1382 28 54.7041 27.8933 55.1827 27.6799C55.6612 27.4664 56.0654 27.1528 56.3953 26.7389C56.7251 26.3314 57 25.8399 57.2199 25.2643L61.8763 13.0218H59.2085L57.1617 18.92C56.9288 19.612 56.7251 20.3072 56.5505 21.0057C56.487 21.2571 56.4236 21.5107 56.3601 21.7665C56.3018 21.5107 56.2456 21.2571 56.1916 21.0057C56.0428 20.3137 55.852 19.6184 55.6192 18.92L53.6402 13.0218H50.9434L55.0372 23.9062L54.8819 24.595C54.7979 25.0089 54.6556 25.3226 54.4551 25.536C54.2546 25.7559 54.0056 25.8852 53.7081 25.924C53.4106 25.9693 53.0711 25.9434 52.6895 25.8464L52.3888 25.7688Z" fill="#171717"/>
      <path d="M80.4605 13.0218V10.4414H77.9382V13.0218H76.3958V15.0008H77.9382V21.0251C77.9382 21.9822 78.2163 22.7195 78.7725 23.2369C79.3287 23.7542 80.1274 24.0129 81.1686 24.0129C81.4338 24.0129 81.7119 23.9935 82.0029 23.9547C82.2939 23.9224 82.5785 23.8642 82.8566 23.7801L82.4589 21.8302C82.3424 21.8561 82.1872 21.8852 81.9932 21.9175C81.8057 21.9434 81.6537 21.9563 81.5373 21.9563C81.1557 21.9563 80.8808 21.8658 80.7127 21.6847C80.5445 21.4972 80.4605 21.2061 80.4605 20.8116V15.0008H82.5559V13.0218H80.4605Z" fill="#171717"/>
      <path d="M35.1399 13.0218V23.8674H37.6621V17.2223C37.6621 16.7373 37.7526 16.3298 37.9337 16C38.1148 15.6702 38.3573 15.4212 38.6613 15.253C38.9717 15.0849 39.3112 15.0008 39.6799 15.0008C40.2167 15.0008 40.6564 15.169 40.9992 15.5053C41.342 15.8351 41.5133 16.2749 41.5133 16.8246V23.8674H43.9774V17.0574C43.9774 16.65 44.055 16.2943 44.2102 15.9903C44.3719 15.6799 44.6015 15.4373 44.899 15.2627C45.1964 15.0881 45.5457 15.0008 45.9466 15.0008C46.464 15.0008 46.907 15.156 47.2757 15.4665C47.6443 15.7769 47.8286 16.2684 47.8286 16.941V23.8674H50.3509V16.5529C50.3509 15.7445 50.1989 15.0687 49.8949 14.5255C49.591 13.9757 49.1803 13.5586 48.6629 13.274C48.1455 12.9895 47.5602 12.8472 46.907 12.8472C46.3444 12.8472 45.8141 12.9572 45.3161 13.177C44.8246 13.3905 44.3977 13.7138 44.0356 14.1471C43.7865 14.446 43.5882 14.7988 43.4406 15.2055C43.2347 14.517 42.9383 13.9766 42.5513 13.5845C42.0728 13.093 41.4422 12.8472 40.6597 12.8472C40.1811 12.8472 39.7219 12.9475 39.2821 13.1479C38.8488 13.342 38.4673 13.6427 38.1374 14.0501C37.9118 14.3344 37.7271 14.677 37.5833 15.0779L37.5069 13.0218H35.1399Z" fill="#171717"/>
      <path d="M85.5445 23.4018C86.3335 23.861 87.2745 24.0905 88.3675 24.0905C89.1759 24.0905 89.8937 23.9709 90.5211 23.7316C91.1549 23.4859 91.6819 23.1463 92.1023 22.713C92.5227 22.2732 92.8202 21.7623 92.9948 21.1803L90.6763 20.7049C90.5663 21.0089 90.4014 21.2676 90.1815 21.481C89.9617 21.688 89.6997 21.8464 89.3958 21.9563C89.0983 22.0598 88.7652 22.1116 88.3966 22.1116C87.8404 22.1116 87.3521 21.9919 86.9317 21.7526C86.5114 21.5133 86.1848 21.1576 85.952 20.6855C85.7426 20.2609 85.6273 19.75 85.6063 19.1528H93.1597V18.3573C93.1597 17.4066 93.0271 16.5885 92.762 15.903C92.5033 15.211 92.1411 14.6419 91.6755 14.1956C91.2163 13.7494 90.686 13.4196 90.0845 13.2061C89.4895 12.9927 88.8622 12.886 88.2026 12.886C87.1678 12.886 86.2656 13.1253 85.496 13.6039C84.7329 14.076 84.1411 14.7324 83.7207 15.5732C83.3068 16.4139 83.0999 17.3937 83.0999 18.5125C83.0999 19.6443 83.3101 20.6273 83.7304 21.4616C84.1573 22.2959 84.762 22.9426 85.5445 23.4018ZM85.6159 17.4357C85.649 17.0283 85.7449 16.6532 85.9035 16.3104C86.1104 15.8707 86.4079 15.5214 86.7959 15.2627C87.184 14.9976 87.6561 14.865 88.2123 14.865C88.7684 14.865 89.2309 14.9943 89.5995 15.253C89.9746 15.5117 90.2559 15.8739 90.4435 16.3395C90.5773 16.6671 90.6633 17.0325 90.7017 17.4357H85.6159Z" fill="#171717"/>
    </svg>
  );
}

function PageHeader({ pageNum, totalPages }: { pageNum: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-between mb-4 flex-shrink-0">
      <MysiteLogo size="small" />
      <span className="text-xs text-muted-foreground font-medium">{pageNum} / {totalPages}</span>
    </div>
  );
}

function PageFooter() {
  return (
    <div className="mt-auto pt-3 flex items-center justify-between flex-shrink-0">
      <span className="text-[10px] text-muted-foreground">Dokument poufny - przygotowany przez mysite.ai</span>
      <span className="text-[10px] text-muted-foreground">mysite.ai &copy; 2026</span>
    </div>
  );
}

function SN({ n }: { n: string }) {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0a0a0a] text-white text-xs font-bold mr-2.5 flex-shrink-0">{n}</span>
  );
}

export default function WealthonPage() {
  return (
    <div className="min-h-screen bg-zinc-100 py-10 flex flex-col items-center gap-10 font-sans print-wrapper">
      <div className="no-print fixed top-6 right-6 z-50">
        <button className="bg-[#0a0a0a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-800 transition-colors cursor-pointer" id="printBtn">Drukuj / Zapisz PDF</button>
        <script dangerouslySetInnerHTML={{ __html: `document.getElementById('printBtn').addEventListener('click', function() { window.print(); })` }} />
      </div>

      {/* ===== PAGE 1 - Cover + Kim jestesmy ===== */}
      <div className="a4-page">
        <PageHeader pageNum={1} totalPages={6} />
        <div className="flex-1 flex flex-col">
          {/* Hero - tytuł + zdjęcie zespołu */}
          <Badge variant="secondary" className="text-xs font-medium px-3 py-1 mb-4 bg-zinc-100 text-zinc-600 rounded-full w-fit">Propozycja partnerstwa</Badge>
          <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-tight text-[#0a0a0a] mb-2">
            <span className="gradient-text">mysite.ai</span> x Wealthon
          </h1>
          <p className="text-[13px] text-zinc-500 leading-relaxed mb-5">Dwa produkty, jeden klient - razem domykamy cykl od reklamy do paragonu.</p>

          <Separator className="mb-5" />

          {/* Co robimy */}
          <div className="mb-5">
            <h2 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Co robi mysite.ai?</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {[
                "Automatyczne posty na FB i IG",
                "Reklamy lokalne z hiper-targetowaniem",
                "Generowanie grafik i treści AI",
                "Klient tylko akceptuje - zero pracy",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-[11px] text-zinc-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8b6ff] mt-1 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Klienci */}
          <div className="mb-6">
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold mb-2">Zaufali nam</p>
            <div className="flex items-center gap-4 flex-wrap">
              {[
                {src:"/client-image-8.png",alt:"Muszelka"},
                {src:"/client-svgviewer-png-output-1.png",alt:"White Bear Coffee"},
                {src:"/client-image-9.png",alt:"Avangarda"},
                {src:"/client-Calrest-Logo-1.png",alt:"Fedde"},
                {src:"/client-image-11.png",alt:"Bazuny"},
                {src:"/client-image-12.png",alt:"Żywiec"},
                {src:"/client-image-13.png",alt:"Zamek Ryn"},
              ].map((logo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={logo.alt} src={logo.src} alt={logo.alt} className="h-[28px] w-auto object-contain opacity-80" />
              ))}
            </div>
          </div>

          {/* Zdjęcie zespołu */}
          <div className="mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team.png" alt="Zespół mysite.ai" className="w-[300px] h-auto" />
          </div>

          {/* Doświadczenie zespołu */}
          <div className="mb-6">
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold mb-2">Doświadczenie zespołu</p>
            <div className="flex items-center gap-4 flex-wrap">
              {[
                {src:"/team-image-49.png",alt:"Oxford"},
                {src:"/team-image-50.png",alt:"TU Delft"},
                {src:"/team-image-52.png",alt:"Politechnika Warszawska"},
                {src:"/team-image-56.png",alt:"Google"},
                {src:"/team-image-53.png",alt:"Snowflake"},
                {src:"/team-image-55.png",alt:"Nethone"},
              ].map((logo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={logo.alt} src={logo.src} alt={logo.alt} className="h-[22px] w-auto object-contain opacity-70" />
              ))}
            </div>
          </div>
        </div>

        {/* Wspólny klient */}
        <Card className="border-zinc-100 shadow-none bg-zinc-50/50 flex-shrink-0 mb-2">
          <CardContent className="p-2.5">
            <p className="text-[11px] text-zinc-600"><span className="font-semibold text-zinc-800">Wspólny klient:</span> Celujemy w tę samą grupę - małe i średnie restauracje, bistro, kawiarnie, food trucki. Wealthon daje im POS i finansowanie. My dajemy marketing i klientów.</p>
          </CardContent>
        </Card>

        {/* trip.info.pl */}
        <Card className="border-zinc-100 shadow-none bg-zinc-50/50 flex-shrink-0">
          <CardContent className="p-2.5 flex gap-3 items-center">
            <div className="w-[55px] flex-shrink-0 rounded-lg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tripinfo.png" alt="trip.info.pl" className="w-full h-auto rounded-lg" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-zinc-800 mb-0.5">Budujemy też: trip.info.pl</p>
              <p className="text-[10px] text-zinc-500 leading-relaxed">Równolegle rozwijamy platformę analityczną opartą o 67 źródeł danych - dane płatnicze, GSM, turystyczne, transportowe i eventowe. Analizujemy jak ludzie przemieszczają się po Polsce. Docelowo te dane pozwolą jeszcze precyzyjniej targetować reklamy i ściągać klientów do biznesów MŚP.</p>
            </div>
          </CardContent>
        </Card>
        <PageFooter />
      </div>

      {/* ===== PAGE 2 - Co robi aplikacja mysite.ai ===== */}
      <div className="a4-page">
        <PageHeader pageNum={2} totalPages={6} />
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-extrabold text-[#0a0a0a] mb-1">Aplikacja mysite.ai - co dostaje restaurator</h2>
          <p className="text-[12px] text-zinc-500 mb-4">Kompletne narzędzie marketingowe stworzone specjalnie dla gastronomii. Zastępuje agencję.</p>

          <div className="flex gap-3 mb-4 items-start">
            {/* Screenshot 1 - Posts */}
            <div className="flex-1 rounded-2xl bg-zinc-50 border border-zinc-100 p-2.5 flex flex-col items-center">
              <div className="w-[140px] rounded-2xl overflow-hidden mb-1.5 bg-white shadow-md border border-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/app-posts.png" alt="mysite.ai - tworzenie postów" className="w-full h-auto" />
              </div>
              <p className="text-[11px] font-semibold text-zinc-800 mt-1">Tworzenie postów</p>
              <p className="text-[10px] text-zinc-500 text-center leading-snug">AI pisze treść, tworzy grafikę, sugeruje promocje</p>
            </div>

            {/* Screenshot 2 - Insights */}
            <div className="flex-1 rounded-2xl bg-zinc-50 border border-zinc-100 p-2.5 flex flex-col items-center">
              <div className="w-[140px] rounded-2xl overflow-hidden mb-1.5 bg-white shadow-md border border-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/app-insights.png" alt="mysite.ai - analityka" className="w-full h-auto" />
              </div>
              <p className="text-[11px] font-semibold text-zinc-800 mt-1">Analityka</p>
              <p className="text-[10px] text-zinc-500 text-center leading-snug">Zasięg, zaangażowanie, nowi obserwujący</p>
            </div>
          </div>

          <h3 className="text-[13px] font-bold text-[#0a0a0a] mb-2">Co robi mysite.ai za restauratora?</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
            {[
              {t:"Generuje treści postów",d:"AI pisze posty dopasowane do restauracji - promocje, menu dnia, wydarzenia."},
              {t:"Tworzy grafiki",d:"Gotowe materiały wizualne do Facebooka i Instagrama, bez grafika."},
              {t:"Sugeruje promocje",d:"Asystent AI podpowiada jakie promocje uruchomić i kiedy."},
              {t:"Planuje publikacje",d:"Kalendarz postów z wyprzedzeniem - restaurator tylko akceptuje."},
              {t:"Prowadzi reklamy",d:"Autopilot reklamowy - hiper-targetowane reklamy na FB i IG automatycznie."},
              {t:"Raportuje wyniki",d:"Przejrzyste raporty: zasięg, kliknięcia, zaangażowanie, nowi obserwujący."},
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-zinc-50/50">
                <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold text-zinc-800">{item.t}</p>
                  <p className="text-[10px] text-zinc-500 leading-snug">{item.d}</p>
                </div>
              </div>
            ))}
          </div>

          <Card className="border-0 shadow-none bg-[#0a0a0a] text-white flex-shrink-0">
            <CardContent className="p-4">
              <p className="text-[13px] leading-relaxed font-medium mb-2">Restaurator w jednej aplikacji ma <span className="gradient-text font-bold">ChatGPT, Canvę, Buffera i wsparcie agencji</span> - a sam skupia się na tym, co robi najlepiej: na kuchni i gościach.</p>
              <p className="text-[11px] text-zinc-400">Dziś obsługujemy restauracje, hotele, kawiarnie i food trucki w całej Polsce.</p>
            </CardContent>
          </Card>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 3 - Atrybucja cz.1: Autopilot reklamowy ===== */}
      <div className="a4-page">
        <PageHeader pageNum={3} totalPages={6} />
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-extrabold text-[#0a0a0a] mb-1">Jak działa nasz autopilot reklamowy</h2>
          <p className="text-[12px] text-zinc-500 mb-4">Kluczowy obszar partnerstwa - atrybucja reklamowa od posta do paragonu</p>

          <p className="text-[13px] text-zinc-700 font-medium mb-3">Restauracja publikuje post na Facebooku lub Instagramie. Dalej wszystko dzieje się automatycznie:</p>

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 1 - AI kategoryzuje post i dobiera strategię</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    A["Restauracja<br>publikuje post<br>np. Niedzielny obiad<br>rodzinny -20%"] --> B["AI analizuje tresc<br>i przypisuje kategorie:<br>Event / Lunch /<br>Promo / Brand"]
    B --> C["AI wybiera<br>zainteresowania<br>z bazy 50 000+<br>wyszukiwanie AI"]
    C --> D["Strategia reklamy:<br>geo 15-20 km<br>+ wiek + plec<br>+ zainteresowania"]`} />

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 2 - Hiper-targetowane reklamy na FB i IG</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    D["Gotowa reklama<br>z precyzyjnym<br>targetowaniem"] --> FB["Facebook<br>Reklama"]
    D --> IG["Instagram<br>Reklama"]
    FB --> T["Mieszkancy okolicy<br>15-20 km od restauracji<br>widza reklame<br>dopasowana do nich"]
    IG --> T`} />

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 3 - Ruch kierowany na stronę restauracji</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    T["Klient klika<br>reklame"] --> U["Trafia na strone WWW<br>restauracji z unikalnym<br>linkiem sledzacym:<br>ID restauracji +<br>ID kampanii +<br>ID reklamy"]
    U --> W["Poznaje oferte,<br>menu, lokalizacje"]
    W --> V["Decyduje sie<br>na wizyte<br>w restauracji"]`} />

          <div className="gradient-bg rounded-lg px-4 py-2">
            <p className="text-[12px] text-zinc-700 font-medium">Każdy krok jest automatyczny. Restaurator tylko publikuje post - resztą zajmuje się AI. System sam dobiera zainteresowania, targetowanie i budżet na podstawie strategii restauracji.</p>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 3 - Atrybucja cz.2: QR + POS + Feedback Loop ===== */}
      <div className="a4-page">
        <PageHeader pageNum={4} totalPages={6} />
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-extrabold text-[#0a0a0a] mb-1">Atrybucja - co daje integracja z Wealthon POS</h2>
          <p className="text-[12px] text-zinc-500 mb-4">Tu zaczyna się rola Wealthon - domykamy pętlę od reklamy do paragonu</p>

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 4 - Klient dostaje QR z promocją na stronie restauracji</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    A["Klient z reklamy<br>trafia na strone WWW<br>restauracji"] --> B["Widzi promocje<br>np. -20% na<br>niedzielny obiad"]
    B --> C["Dostaje unikalny<br>QR kod rabatowy<br>powiazany z kampania"]
    C --> D["Przychodzi do<br>restauracji i pokazuje<br>QR kod przy kasie"]
    D --> E["Wealthon POS<br>skanuje QR,<br>nalicza rabat<br>i rejestruje transakcje"]`} />

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 5 - Łączenie danych: reklama + paragon</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    E["Wealthon POS<br>wysyla sygnal:<br>QR zeskanowany,<br>klient X, kwota Y"] --> F["mysite.ai laczy:<br>ten QR pochodzi<br>z reklamy Z<br>z kampanii W"]
    F --> G["Raport:<br>Reklama niedzielne<br>obiady przyniosla<br>23 klientow<br>i 4 200 zl przychodu"]`} />

          <h3 className="text-[12px] font-bold text-[#0a0a0a] mb-2">Krok 6 - Algorytm Meta uczy się i poprawia reklamy</h3>
          <MermaidDiagram className="mb-5 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    G["Dane o konwersjach<br>przesylane do Meta<br>przez Pixel / API"] --> H["Algorytm Meta<br>uczy sie kto<br>naprawde kupuje"]
    H --> I["Kolejne reklamy<br>sa lepiej<br>targetowane"]
    I --> J["Nizszy koszt<br>pozyskania klienta<br>wyzszy ROI"]
    J -.->|"petla uczenia"| H`} />

          <div className="gradient-bg rounded-lg px-4 py-2.5">
            <p className="text-[13px] text-zinc-700 font-bold mb-1">Dlaczego to zmienia grę?</p>
            <p className="text-[12px] text-zinc-600">Dziś żadna restauracja w Polsce nie ma atrybucji reklam aż do paragonu. Łącząc mysite.ai z Wealthon POS, tworzymy pierwszy taki system - restaurator widzi dokładnie, ile przychodu przyniosła każda złotówka wydana na reklamę. A algorytm Meta dostaje realne dane i z czasem reklamy są coraz tańsze i skuteczniejsze.</p>
          </div>
        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 4 - Pozostałe obszary współpracy ===== */}
      <div className="a4-page">
        <PageHeader pageNum={5} totalPages={6} />
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-extrabold text-[#0a0a0a] mb-4">Pozostałe obszary współpracy</h2>

          <div className="mb-4">
            <div className="flex items-start mb-2"><SN n="1"/><h3 className="text-[13px] font-bold text-[#0a0a0a] pt-1">Wspólne eventy Social → Table</h3></div>
            <p className="text-[12px] text-zinc-600 ml-[38px] mb-2">mysite.ai organizuje cykl bezpłatnych spotkań dla restauratorów (Warszawa, Lublin, kolejne miasta). Wealthon jako partner - stoisko, dostęp do sceny, wspólna baza kontaktów z właścicielami lokali.</p>
          </div>

          <div className="mb-4">
            <div className="flex items-start mb-2"><SN n="2"/><h3 className="text-[13px] font-bold text-[#0a0a0a] pt-1">Moduł mysite.ai w marketplace Wealthon</h3></div>
            <p className="text-[12px] text-zinc-600 ml-[38px] mb-2">mysite.ai jako dodatkowa usługa w panelu Wealthon POS. Restaurator kupujący POS dostaje propozycję: „chcesz marketing? Włącz jednym kliknięciem". Wealthon poszerza ekosystem, mysite.ai zyskuje kanał dystrybucji.</p>
          </div>

          <div className="mb-5">
            <div className="flex items-start mb-2"><SN n="3"/><h3 className="text-[13px] font-bold text-[#0a0a0a] pt-1">Limity kredytowe na reklamy - przesunięcie ryzyka</h3></div>
            <p className="text-[12px] text-zinc-600 ml-[38px] mb-1">Problem: restauracje często nie mają budżetu na reklamy i traktują je jako koszt, który się nie zwraca. Ale gdy zaczynają dostawać cotygodniowy raport ile ludzi przyszło z reklam - zmieniają zdanie.</p>
            <p className="text-[12px] text-zinc-600 ml-[38px] mb-2">Dziś ryzyko za reklamy Meta Ads ponosi mysite.ai. Z limitem Wealthon to ryzyko przechodzi na produkt finansowy - a restaurator płaci z realnego obrotu, który reklamy generują.</p>
            <MermaidDiagram className="ml-[38px] my-3 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:min-h-[120px]" chart={`flowchart LR
    A["Resto nie ma<br>budzetu na reklamy"] --> B["Wealthon daje<br>limit kredytowy<br>lub POSCASH"]
    B --> C["mysite.ai prowadzi<br>kampanie FB + IG"]
    C --> D["Cotygodniowy raport:<br>ilu klientow przyszlo"]
    D --> E["Obrot rosnie<br>w Wealthon POS"]
    E --> F["Splata z obrotu<br>automatycznie"]
    F -.->|"cykl"| C`} />
          </div>

          <div className="mb-5">
            <div className="flex items-start mb-2"><SN n="5"/><h3 className="text-[13px] font-bold text-[#0a0a0a] pt-1">Wzajemne polecanie klientów</h3></div>
            <p className="text-[12px] text-zinc-600 ml-[38px] mb-2">Każda firma poleca drugą swoim klientom. Model prowizyjny lub partnerski.</p>
            <div className="ml-[38px] grid grid-cols-2 gap-3">
              <Card className="border-purple-100 shadow-none bg-purple-50/50">
                <CardContent className="p-3">
                  <p className="text-[12px] font-semibold text-zinc-800 mb-1">mysite.ai poleca Wealthon:</p>
                  <div className="space-y-1">
                    {["System POS do restauracji", "Zamawiarkę online", "Finansowanie i limit kredytowy"].map((item, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-600"><span className="text-purple-400">→</span>{item}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-blue-100 shadow-none bg-blue-50/50">
                <CardContent className="p-3">
                  <p className="text-[12px] font-semibold text-zinc-800 mb-1">Wealthon poleca mysite.ai:</p>
                  <div className="space-y-1">
                    {["Automatyczny marketing", "Posty i grafiki na social media", "Reklamy na Facebooku"].map((item, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-600"><span className="text-blue-400">→</span>{item}</div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
        <PageFooter />
      </div>

      {/* ===== PAGE 4 - Podsumowanie + kontakt ===== */}
      <div className="a4-page">
        <PageHeader pageNum={6} totalPages={6} />
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-extrabold text-[#0a0a0a] mb-4">Podsumowanie - co zyskujemy razem?</h2>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <Card className="border-zinc-100 shadow-none">
              <CardContent className="p-3">
                <p className="text-[13px] font-bold text-zinc-800 mb-2">Wealthon zyskuje</p>
                <div className="space-y-1.5">
                  {["Wyższe obroty klientów POS - reklamy generują więcej zamówień", "Reklamy kierowane na zamawiarkę Wealthon - bezpośrednia konwersja", "Atrybucja jako dowód wartości POS - restaurator widzi ROI", "Moduł marketingowy w marketplace - więcej wartości, mniejszy churn", "Dostęp do sieci restauratorów przez eventy i cross-polecanie", "Przeniesienie ryzyka za reklamy z mysite.ai na limit kredytowy"].map((item, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-600"><span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-1.5 flex-shrink-0" />{item}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-zinc-100 shadow-none">
              <CardContent className="p-3">
                <p className="text-[13px] font-bold text-zinc-800 mb-2">mysite.ai zyskuje</p>
                <div className="space-y-1.5">
                  {["Kanał dystrybucji przez marketplace Wealthon", "Finansowanie reklam z limitu - ryzyko przechodzi na Wealthon", "Zamknięcie pętli: reklama → QR → paragon w POS", "Kierowanie ruchu na zamawiarkę - wyższy conversion rate", "Nowi klienci z polecenia Wealthon", "Wspólna marka na eventach gastronomicznych"].map((item, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-600"><span className="w-1.5 h-1.5 rounded-full bg-[#93c5fd] mt-1.5 flex-shrink-0" />{item}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-zinc-100 shadow-none bg-zinc-50/50 mb-3">
            <CardContent className="p-3">
              <p className="text-[12px] font-bold text-zinc-800 mb-1">Proponowane kolejne kroki</p>
              <div className="space-y-1">
                {[
                  "Spotkanie zespołów - omówienie szczegółów integracji",
                  "Pilot: moduł mysite.ai dla 10-20 klientów Wealthon POS",
                  "Test kierowania reklam na zamawiarkę Wealthon",
                  "Wspólny event Social → Table z Wealthon jako partnerem",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px] text-zinc-600">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-zinc-100 text-zinc-500 text-[10px] font-bold flex-shrink-0">{i + 1}</span>
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-none bg-[#0a0a0a] text-white flex-shrink-0">
          <CardContent className="p-4">
            <p className="text-[13px] leading-relaxed font-medium">
              Razem domykamy cykl:{" "}
              <span className="gradient-text font-bold">od reklamy na Facebooku, przez wizytę w restauracji, aż po paragon w Wealthon POS</span>{" "}
              - a restaurator widzi to wszystko w jednym miejscu.
            </p>
          </CardContent>
        </Card>

        <div className="mt-auto pt-3 flex items-end justify-between flex-shrink-0">
          <div>
            <MysiteLogo size="small" />
            <p className="text-[10px] text-muted-foreground mt-1">Dokument poufny - przygotowany przez mysite.ai</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-zinc-400">Porozmawiajmy o szczegółach</p>
            <p className="text-sm font-bold text-[#0a0a0a]">p.pijanowski@mysite.ai</p>
            <p className="text-[11px] text-zinc-600">+48 797 743 390</p>
            <p className="text-[10px] text-muted-foreground mt-1">mysite.ai &copy; 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
