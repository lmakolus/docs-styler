"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import MermaidDiagram from "@/components/mermaid-diagram";

function TripLogo({ size = "default" }: { size?: "default" | "small" }) {
  const w = size === "small" ? 120 : 160;
  const h = size === "small" ? 35 : 47;
  return (
    <svg width={w} height={h} viewBox="0 0 137 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M33.3333 5C34.1238 7.35848 35.9749 9.20955 38.3333 10C35.9749 10.7905 34.1238 12.6415 33.3333 15C32.5429 12.6415 30.6918 10.7905 28.3333 10C30.6918 9.20955 32.5429 7.35848 33.3333 5Z" fill="#0A0A0A"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M25 11.6667C28.6819 11.6667 31.6667 14.6514 31.6667 18.3333V25C31.6667 28.6819 28.6819 31.6667 25 31.6667H11.6667C7.98477 31.6667 5 28.6819 5 25V11.6667H25ZM20 15C19.0795 15 18.3333 15.7462 18.3333 16.6667V21.6667C18.3333 22.5871 19.0795 23.3333 20 23.3333C20.9205 23.3333 21.6667 22.5871 21.6667 21.6667V16.6667C21.6667 15.7462 20.9205 15 20 15ZM26.6667 15C25.7462 15 25 15.7462 25 16.6667V21.6667C25 22.5871 25.7462 23.3333 26.6667 23.3333C27.5871 23.3333 28.3333 22.5871 28.3333 21.6667V16.6667C28.3333 15.7462 27.5871 15 26.6667 15Z" fill="#0A0A0A"/>
      <path d="M78.4202 28.5954C77.4404 28.5954 76.5745 28.4549 75.8226 28.1738C75.0706 27.8928 74.4516 27.4826 73.9655 26.9434C73.487 26.4041 73.1756 25.7509 73.0312 24.9837L75.7998 24.4596C75.9745 25.0901 76.2821 25.561 76.7227 25.8724C77.1708 26.1762 77.7556 26.3281 78.4772 26.3281C79.2064 26.3281 79.7836 26.1838 80.209 25.8952C80.6419 25.599 80.8584 25.2344 80.8584 24.8014C80.8584 24.4368 80.7179 24.1368 80.4368 23.9014C80.1558 23.6583 79.7229 23.4722 79.138 23.3431L76.9619 22.876C75.7618 22.6177 74.8656 22.1924 74.2731 21.5999C73.6807 21.0075 73.3844 20.2441 73.3844 19.3099C73.3844 18.52 73.6009 17.8364 74.0338 17.2591C74.4668 16.6819 75.0668 16.2337 75.834 15.9147C76.6087 15.5957 77.505 15.4362 78.5228 15.4362C79.4874 15.4362 80.3153 15.5729 81.0065 15.8464C81.7053 16.1198 82.2674 16.5034 82.6927 16.9971C83.1256 17.4832 83.4257 18.0566 83.5928 18.7174L80.9495 19.2415C80.8052 18.7934 80.5432 18.4174 80.1634 18.1136C79.7836 17.8022 79.2482 17.6465 78.557 17.6465C77.9265 17.6465 77.3987 17.787 76.9733 18.068C76.5556 18.3415 76.3467 18.6947 76.3467 19.1276C76.3467 19.4998 76.4872 19.8074 76.7682 20.0505C77.0493 20.2935 77.5126 20.4834 78.1582 20.6201L80.3229 21.0758C81.5306 21.3341 82.4269 21.748 83.0117 22.3177C83.5966 22.8874 83.889 23.6203 83.889 24.5166C83.889 25.3217 83.6573 26.0319 83.194 26.6471C82.7307 27.2548 82.0851 27.7333 81.2572 28.0827C80.4368 28.4245 79.4912 28.5954 78.4202 28.5954Z" fill="#0A0A0A"/>
      <path d="M85.4964 28.3333V15.5957H88.4586V28.3333H85.4964ZM85.4394 13.75V10.9587H88.5156V13.75H85.4394Z" fill="#0A0A0A"/>
      <path d="M111.555 28.3333V25.0635H114.939V28.3333H111.555Z" fill="#0A0A0A"/>
      <path d="M120.938 28.5954C120.133 28.5954 119.408 28.4511 118.762 28.1624C118.117 27.8662 117.608 27.4333 117.236 26.8636C116.863 26.2939 116.677 25.5914 116.677 24.7559C116.677 24.0343 116.81 23.438 117.076 22.9671C117.35 22.4962 117.714 22.1202 118.17 21.8392C118.633 21.5582 119.153 21.3455 119.731 21.2012C120.308 21.0569 120.908 20.9543 121.531 20.8936C122.268 20.81 122.868 20.7378 123.331 20.6771C123.794 20.6163 124.132 20.5176 124.345 20.3809C124.565 20.2441 124.675 20.0315 124.675 19.7428V19.6859C124.675 19.2681 124.592 18.9149 124.425 18.6263C124.258 18.3301 124.007 18.106 123.673 17.9541C123.346 17.7946 122.94 17.7148 122.454 17.7148C121.96 17.7148 121.531 17.7908 121.166 17.9427C120.809 18.0946 120.517 18.2921 120.289 18.5352C120.061 18.7782 119.894 19.0403 119.788 19.3213L117.042 18.763C117.293 18.0111 117.68 17.392 118.204 16.9059C118.728 16.4122 119.351 16.0438 120.073 15.8008C120.802 15.5577 121.592 15.4362 122.442 15.4362C123.042 15.4362 123.646 15.5084 124.254 15.6527C124.869 15.7894 125.431 16.0248 125.94 16.359C126.449 16.6933 126.859 17.1414 127.171 17.7035C127.482 18.2655 127.638 18.9719 127.638 19.8226V28.3333H124.801V26.5788H124.687C124.497 26.9358 124.235 27.27 123.901 27.5814C123.574 27.8852 123.164 28.1321 122.67 28.3219C122.184 28.5042 121.607 28.5954 120.938 28.5954ZM121.702 26.3965C122.317 26.3965 122.845 26.275 123.285 26.0319C123.734 25.7888 124.079 25.4698 124.322 25.0749C124.573 24.6723 124.698 24.2356 124.698 23.7646V22.2607C124.599 22.3367 124.432 22.4089 124.197 22.4772C123.969 22.5456 123.711 22.6063 123.422 22.6595C123.141 22.7127 122.86 22.7582 122.579 22.7962C122.306 22.8342 122.074 22.8646 121.884 22.8874C121.444 22.9481 121.045 23.0469 120.688 23.1836C120.331 23.3203 120.05 23.514 119.845 23.7646C119.647 24.0077 119.548 24.3267 119.548 24.7217C119.548 25.0863 119.64 25.3939 119.822 25.6445C120.012 25.8876 120.266 26.0737 120.585 26.2028C120.912 26.3319 121.284 26.3965 121.702 26.3965Z" fill="#0A0A0A"/>
      <path d="M129.849 28.3333V15.5957H132.811V28.3333H129.849ZM129.792 13.75V10.9587H132.868V13.75H129.792Z" fill="#0A0A0A"/>
      <path d="M61.8303 30.5664L61.1353 32.8792C61.3328 32.9628 61.6063 33.0349 61.9557 33.0957C62.3126 33.1565 62.7 33.1868 63.1178 33.1868C63.8849 33.1868 64.5495 33.0615 65.1116 32.8109C65.6736 32.5602 66.1484 32.1918 66.5357 31.7057C66.9231 31.2272 67.2459 30.65 67.5042 29.974L72.9729 15.5957H69.8398L67.4358 22.5228C67.1624 23.3355 66.9231 24.152 66.718 24.9723C66.6435 25.2677 66.569 25.5655 66.4945 25.8659C66.426 25.5655 66.36 25.2677 66.2965 24.9723C66.1218 24.1596 65.8977 23.3431 65.6243 22.5228L63.3001 15.5957H60.1327L64.9407 28.3789L64.7584 29.1878C64.6597 29.6739 64.4926 30.0423 64.2571 30.293C64.0216 30.5512 63.7292 30.7031 63.3798 30.7487C63.0304 30.8019 62.6317 30.7715 62.1835 30.6576L61.8303 30.5664Z" fill="#0A0A0A"/>
      <path d="M94.7992 15.5957V12.5651H91.8369V15.5957H90.0254V17.9199H91.8369V24.9951C91.8369 26.1192 92.1635 26.9851 92.8167 27.5928C93.4699 28.2004 94.408 28.5042 95.6309 28.5042C95.9423 28.5042 96.2689 28.4814 96.6107 28.4359C96.9525 28.3979 97.2867 28.3295 97.6133 28.2308L97.1462 25.9408C97.0094 25.9711 96.8271 26.0053 96.5993 26.0433C96.379 26.0737 96.2005 26.0889 96.0638 26.0889C95.6157 26.0889 95.2929 25.9825 95.0954 25.7699C94.8979 25.5496 94.7992 25.2078 94.7992 24.7445V17.9199H97.2601V15.5957H94.7992Z" fill="#0A0A0A"/>
      <path d="M100.77 27.7865C101.697 28.3257 102.802 28.5954 104.086 28.5954C105.035 28.5954 105.878 28.4549 106.615 28.1738C107.359 27.8852 107.978 27.4864 108.472 26.9775C108.966 26.461 109.315 25.861 109.52 25.1774L106.797 24.6191C106.668 24.9761 106.474 25.2799 106.216 25.5306C105.958 25.7737 105.65 25.9597 105.293 26.0889C104.944 26.2104 104.553 26.2712 104.12 26.2712C103.467 26.2712 102.893 26.1306 102.399 25.8496C101.906 25.5686 101.522 25.1508 101.249 24.5964C101.003 24.0977 100.867 23.4976 100.843 22.7962H109.714V21.862C109.714 20.7454 109.558 19.7846 109.247 18.9795C108.943 18.1668 108.518 17.4984 107.971 16.9743C107.431 16.4502 106.809 16.0628 106.102 15.8122C105.403 15.5615 104.667 15.4362 103.892 15.4362C102.677 15.4362 101.617 15.7172 100.713 16.2793C99.8169 16.8338 99.1219 17.6047 98.6282 18.5921C98.1421 19.5795 97.899 20.7303 97.899 22.0443C97.899 23.3735 98.1459 24.528 98.6396 25.5078C99.1409 26.4876 99.8511 27.2472 100.77 27.7865ZM100.854 20.7796C100.893 20.3011 101.005 19.8605 101.192 19.458C101.435 18.9415 101.784 18.5314 102.24 18.2275C102.696 17.9161 103.25 17.7604 103.903 17.7604C104.556 17.7604 105.1 17.9123 105.532 18.2161C105.973 18.52 106.303 18.9453 106.524 19.4922C106.681 19.8769 106.782 20.306 106.827 20.7796H100.854Z" fill="#0A0A0A"/>
      <path d="M41.5723 15.5957V28.3333H44.5345V20.529C44.5345 19.9593 44.6408 19.4808 44.8535 19.0934C45.0662 18.7061 45.351 18.4136 45.708 18.2161C46.0726 18.0187 46.4714 17.9199 46.9043 17.9199C47.5347 17.9199 48.0512 18.1174 48.4538 18.5124C48.8563 18.8997 49.0576 19.4162 49.0576 20.0618V28.3333H51.9515V20.3353C51.9515 19.8568 52.0426 19.439 52.2249 19.082C52.4148 18.7174 52.6845 18.4326 53.0339 18.2275C53.3832 18.0225 53.7934 17.9199 54.2643 17.9199C54.872 17.9199 55.3923 18.1022 55.8252 18.4668C56.2581 18.8314 56.4746 19.4086 56.4746 20.1986V28.3333H59.4368V19.7428C59.4368 18.7934 59.2584 17.9997 58.9014 17.3617C58.5444 16.716 58.0621 16.2261 57.4544 15.8919C56.8468 15.5577 56.1594 15.3906 55.3923 15.3906C54.7314 15.3906 54.1086 15.5197 53.5238 15.778C52.9465 16.0286 52.4452 16.4084 52.0199 16.9173C51.7273 17.2683 51.4944 17.6827 51.3211 18.1603C51.0793 17.3517 50.7312 16.7171 50.2767 16.2565C49.7146 15.6793 48.9741 15.3906 48.055 15.3906C47.4929 15.3906 46.9537 15.5084 46.4372 15.7438C45.9283 15.9717 45.4801 16.3249 45.0928 16.8034C44.8278 17.1373 44.6108 17.5396 44.442 18.0104L44.3522 15.5957H41.5723Z" fill="#0A0A0A"/>
    </svg>
  );
}

function CriterionBadge({ code, name, type }: { code: string; name: string; type: "scored" | "access" | "extra" }) {
  const colors = {
    scored: "bg-purple-100 text-purple-800 border-purple-200",
    access: "bg-blue-100 text-blue-800 border-blue-200",
    extra: "bg-amber-100 text-amber-800 border-amber-200",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${colors[type]}`}>
      <span className="opacity-60">{code}</span> {name}
    </span>
  );
}

function SlideHeader({ slideNum, totalSlides, criteria }: { slideNum: number; totalSlides: number; criteria?: { code: string; name: string; type: "scored" | "access" | "extra" }[] }) {
  return (
    <div className="flex items-center justify-between mb-5 flex-shrink-0">
      <TripLogo size="small" />
      <div className="flex items-center gap-2">
        {criteria?.map((c) => <CriterionBadge key={c.code} {...c} />)}
        <span className="text-[14px] text-zinc-400 font-medium ml-2">{slideNum} / {totalSlides}</span>
      </div>
    </div>
  );
}

function SlideFooter() {
  return (
    <div className="mt-auto pt-3 flex items-center justify-between flex-shrink-0">
      <span className="text-[12px] text-zinc-400">Prezentacja panelowa - INFOSTRATEG VIII / NCBR</span>
      <span className="text-[12px] text-zinc-400">TRIP / JETLABS + SGGW &copy; 2026</span>
    </div>
  );
}

function SN({ n }: { n: string }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0a0a0a] text-white text-[13px] font-bold mr-3 flex-shrink-0">{n}</span>
  );
}

export default function TripPanelPage() {
  const TOTAL = 13;
  return (
    <div className="min-h-screen bg-zinc-100 py-10 flex flex-col items-center gap-10 font-sans print-wrapper">
      <div className="no-print fixed top-6 right-6 z-50">
        <button className="bg-[#0a0a0a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-800 transition-colors cursor-pointer" id="printBtn">Drukuj / Zapisz PDF</button>
        <script dangerouslySetInnerHTML={{ __html: `document.getElementById('printBtn').addEventListener('click', function() { window.print(); })` }} />
      </div>

      {/* ===== SLIDE 1 - Tytul ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={1} totalSlides={TOTAL} criteria={[{ code: "KD1", name: "Zgodnosc z zakresem", type: "access" }]} />
        <div className="flex-1 flex gap-10 items-center min-h-0">
          <div className="flex-1 flex flex-col justify-center">
            <Badge variant="secondary" className="text-[13px] font-medium px-4 py-1.5 mb-4 bg-zinc-100 text-zinc-600 rounded-full w-fit">INFOSTRATEG VIII / NCBR</Badge>
            <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#0a0a0a] mb-3">
              <span className="gradient-text">TRIP</span> - Turystyczny<br/>Radar Informacji<br/>i Prognoz
            </h1>
            <p className="text-[18px] text-zinc-500 leading-relaxed mb-6">Ogolnopolska platforma danych i AI dla turystyki</p>
            <Separator className="mb-6 max-w-[80px]" />
            <div className="flex gap-5 items-center mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trip/Logo/Logotype.svg" alt="TRIP" className="h-[32px] w-auto" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trip/SGGW-znak-podstawowy-PL-ciemnozielony-RGB-2 1.png" alt="SGGW" className="h-[32px] w-auto opacity-80" />
            </div>
            <div className="space-y-2">
              <p className="text-[15px] text-zinc-600"><span className="font-bold text-zinc-800">Konsorcjum:</span> JETLABS (lider) + SGGW Katedra SI</p>
              <p className="text-[15px] text-zinc-600"><span className="font-bold text-zinc-800">Uprawniony:</span> Ministerstwo Sportu i Turystyki</p>
              <p className="text-[15px] text-zinc-600"><span className="font-bold text-zinc-800">Budzet:</span> ~31,5 mln PLN &middot; 40 miesiecy &middot; 3 fazy</p>
            </div>
          </div>
          <div className="w-[480px] flex-shrink-0 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/trip/image 2.png" alt="TRIP APP Dashboard" className="w-full h-auto drop-shadow-2xl" />
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 2 - Problem i cel projektu ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={2} totalSlides={TOTAL} criteria={[{ code: "KD1", name: "Zgodnosc z celami programu", type: "access" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Problem - fragmentarycznosc danych turystycznych</h2>
          <p className="text-[15px] text-zinc-500 mb-5">Turystyka = <span className="font-bold text-zinc-700">144,5 mld PLN</span> (4% PKB), ale zarzadzana na podstawie opoznionych statystyk</p>
          <div className="flex gap-6 flex-1 min-h-0">
            <div className="flex-1 space-y-2.5">
              {[
                { src: "GUS", desc: "Dane roczne/kwartalne, opoznienie 3-6 mies." },
                { src: "Operatorzy GSM", desc: "Dostepne, ale osobno i drogo" },
                { src: "Karty platnicze", desc: "Agregaty bez kontekstu" },
                { src: "Booking / Airbnb", desc: "Dane wycinkowe" },
                { src: "Transport", desc: "PKP, GDDKiA, Flightradar - brak integracji" },
              ].map((item) => (
                <div key={item.src} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-300 flex-shrink-0" />
                  <div>
                    <span className="text-[15px] font-bold text-zinc-800">{item.src}</span>
                    <span className="text-[14px] text-zinc-500 ml-2">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="w-[400px] flex flex-col gap-3">
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold">Cele TRIP</p>
              <div className="grid grid-cols-2 gap-2.5 mb-auto">
                {["Jedno zrodlo prawdy", "Prognozowanie AI", "Alerty real-time", "Mapa ciepla", "Spojne API", "Aplikacja mobilna"].map((item) => (
                  <div key={item} className="text-center rounded-xl bg-zinc-50 border border-zinc-200 p-3">
                    <p className="text-[14px] font-bold text-zinc-700">{item}</p>
                  </div>
                ))}
              </div>
              <Card className="border-0 shadow-none bg-[#0a0a0a] text-white">
                <CardContent className="p-4">
                  <p className="text-[15px] leading-relaxed font-medium">
                    TRIP realizuje cel programu: <span className="gradient-text font-bold">nowoczesne e-uslugi publiczne i evidence-based policy</span>.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 3 - STAN WIEDZY (State of the Art) ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={3} totalSlides={TOTAL} criteria={[{ code: "K5", name: "Wartosc naukowa", type: "extra" }, { code: "K1", name: "Innowacyjnosc", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Stan wiedzy - co istnieje i gdzie sa luki</h2>
          <p className="text-[15px] text-zinc-500 mb-4">Analiza wg podrecznika Frascati: istniejacy zasob wiedzy w dziedzinie</p>
          <div className="flex gap-5 flex-1 min-h-0">
            <div className="flex-1 flex flex-col gap-3">
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold">Istniejace rozwiazania i wiedza</p>
              <div className="space-y-2">
                {[
                  { area: "Prognozowanie popytu turystycznego", status: "Modele LSTM/TFT dzialaja na POJEDYNCZYCH zrodlach (np. same noclegi lub sam GSM). Brak fuzji wielomodalnej w skali krajowej." },
                  { area: "Platformy destination intelligence", status: "Mabrian, Data Appeal, Mastercard TI - globalne, ale: drogo, zamkniete, brak granulacji do gmin, brak polskich danych." },
                  { area: "Statystyka publiczna (GUS)", status: "Opublikowana z opoznieniem 3-6 mies., brak poziomu dziennego, brak prognoz i alertow." },
                  { area: "Dane mobilne (GSM)", status: "Operatorzy oferuja agregaty, ale bez fuzji z innymi zrodlami i bez warstwy predykcyjnej." },
                  { area: "Asystenci konwersacyjni (RAG/LLM)", status: "Istnieja ogolne chatboty, ale brak RAG na danych turystycznych z baza wektorowa i walidacja domenowa." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-50 border border-zinc-100">
                    <span className="w-2 h-2 rounded-full bg-red-300 flex-shrink-0 mt-1.5" />
                    <div>
                      <p className="text-[13px] font-bold text-zinc-800">{item.area}</p>
                      <p className="text-[12px] text-zinc-500 leading-snug">{item.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-[380px] flex flex-col gap-3">
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold">Kluczowe luki w stanie wiedzy</p>
              <div className="space-y-2.5 flex-1">
                {[
                  { gap: "Brak metody fuzji >5 klas danych turystycznych", ref: "Lit.: Li et al. 2023, Zhang et al. 2024" },
                  { gap: "Brak kwantyfikacji niepewnosci prognoz turystycznych", ref: "Lit.: Yang et al. 2024" },
                  { gap: "Brak benchmarku jedno- vs wielozrodlowy na danych krajowych", ref: "Brak publikacji" },
                  { gap: "Brak RAG domenowego dla turystyki z walidacja halucynacji", ref: "Brak publikacji" },
                  { gap: "Brak optymalizacji kosztow danych komercyjnych przy zachowaniu jakosci", ref: "Brak publikacji" },
                ].map((item, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                    <p className="text-[13px] font-bold text-amber-800">{item.gap}</p>
                    <p className="text-[11px] text-amber-600">{item.ref}</p>
                  </div>
                ))}
              </div>
              <Card className="border-0 shadow-none bg-[#0a0a0a] text-white">
                <CardContent className="p-3">
                  <p className="text-[12px] text-zinc-300">Zrodla: OECD Tourism Trends 2025, UNWTO/ADB Tourism Data Hub 2024, Li &amp; Law 2020 Tourism Management, PIE 2024</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 4 - PRZEJŚCIE DO NOWEJ WIEDZY ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={4} totalSlides={TOTAL} criteria={[{ code: "K5", name: "Wartosc naukowa", type: "extra" }, { code: "K1", name: "Innowacyjnosc", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Przejscie do nowej wiedzy - wklad naukowy TRIP</h2>
          <p className="text-[15px] text-zinc-500 mb-4">Wg podrecznika Frascati: nowe elementy wnoszone ponad istniejacy stan wiedzy</p>
          <div className="flex gap-5 flex-1 min-h-0">
            <div className="flex-1 space-y-2.5">
              {[
                { n: "1", from: "Pojedyncze zrodla (GSM LUB noclegi)", to: "Fuzja wielomodalna: GSM + karty + OTA + pogoda + transport w jednym modelu predykcyjnym", novelty: "Nowa metoda laczenia >5 klas danych dla turystyki na poziomie krajowym" },
                { n: "2", from: "Prognozy punktowe bez miary pewnosci", to: "Kwantyfikacja niepewnosci: conformal prediction, MC-dropout, kalibracja CI 80%/90%", novelty: "Pierwsza implementacja prediction intervals dla prognoz turystycznych w skali kraju" },
                { n: "3", from: "Brak benchmarku na polskich danych", to: "Systematyczny benchmark: 5 rodzin modeli x 4 horyzonty, jedno- vs wielozrodlowy, ΔMAPE ≥5%", novelty: "Nowy benchmark empiryczny - wklad kazdej modalnosci zmierzony" },
                { n: "4", from: "Ogolne chatboty bez domeny", to: "RAG turystyczny z lokalna baza wektorowa (HNSW), walidacja domenowa, zero danych na zewnatrz", novelty: "Pierwszy bezpieczny asystent konwersacyjny dla administracji turystycznej" },
                { n: "5", from: "Pelne dane = pelny koszt", to: "Optymalizacja kosztow danych: 30-50% redukcja wolumenu, ≤10 p.p. wzrost MAPE", novelty: "Nowa metoda adaptacyjnego probkowania i degraded mode" },
              ].map((item) => (
                <div key={item.n} className="flex items-start gap-3">
                  <SN n={item.n} />
                  <div className="flex-1">
                    <div className="flex gap-2 items-center mb-0.5">
                      <span className="text-[11px] text-red-400 line-through">{item.from}</span>
                      <span className="text-[11px] text-zinc-300">&#8594;</span>
                      <span className="text-[11px] text-green-700 font-bold">{item.to}</span>
                    </div>
                    <p className="text-[12px] text-zinc-500">{item.novelty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="gradient-bg rounded-xl px-5 py-2.5 mt-2">
            <p className="text-[13px] text-zinc-700"><span className="font-bold">Wg podrecznika Frascati:</span> Projekt wnosi nowe elementy do stanu wiedzy - nowosc w ZASTOSOWANIU (fuzja danych, predykcja, RAG) i SKALI (caly kraj, wielozrodlowy, produkcyjny).</p>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 5 - Innowacyjnosc - konkurencja ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={5} totalSlides={TOTAL} criteria={[{ code: "K1", name: "Innowacyjnosc rezultatow (0-5)", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Innowacyjnosc - kazdy ma cos, nikt nie ma wszystkiego</h2>
          <p className="text-[15px] text-zinc-500 mb-3">Innowacja produktowa na skale europejska/swiatowa - potwierdzona analiza 8 platform</p>
          <div className="overflow-hidden rounded-xl border border-zinc-200 flex-1">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#0a0a0a] text-white">
                  <th className="text-left p-2.5 font-bold">Cecha</th>
                  <th className="text-center p-2.5 font-bold">Mabrian</th>
                  <th className="text-center p-2.5 font-bold">Data Appeal</th>
                  <th className="text-center p-2.5 font-bold">Mastercard TI</th>
                  <th className="text-center p-2.5 font-bold">ForwardKeys</th>
                  <th className="text-center p-2.5 font-bold">AirDNA</th>
                  <th className="text-center p-2.5 font-bold bg-zinc-800"><span className="gradient-text font-extrabold">TRIP</span></th>
                </tr>
              </thead>
              <tbody>
                {[
                  { f: "Zrodla danych", vals: ["~30", "~20", "~13", "~5", "~3", "67+"] },
                  { f: "Prognozy AI / ML", vals: ["cz.", "cz.", false, true, true, true] },
                  { f: "Granulacja do gminy", vals: ["cz.", "cz.", "cz.", false, true, true] },
                  { f: "API otwarte / publiczne", vals: ["cz.", "cz.", false, "cz.", true, true] },
                  { f: "Dane GSM + kartowe lacznie", vals: [false, "cz.", "cz.", false, false, true] },
                  { f: "Asystent konwersacyjny (LLM)", vals: [false, false, false, false, false, true] },
                  { f: "System alertow real-time", vals: ["cz.", false, false, false, false, true] },
                  { f: "Scenariusze co-jesli", vals: [false, false, false, false, false, true] },
                  { f: "Aplikacja mobilna + platforma panst.", vals: [false, false, false, false, false, true] },
                ].map((row, i) => {
                  const renderCell = (val: boolean | string, isTrip?: boolean) => {
                    if (val === true) return <span className={`font-bold text-[17px] ${isTrip ? "text-green-500" : "text-green-600"}`}>&#10003;</span>;
                    if (val === false) return <span className="text-zinc-200 text-[17px]">&#10007;</span>;
                    if (val === "cz.") return <span className="text-amber-500 text-[12px] font-bold">~</span>;
                    return <span className={`text-[13px] font-bold ${isTrip ? "text-green-600" : "text-zinc-600"}`}>{val}</span>;
                  };
                  return (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-zinc-50/60"}>
                      <td className="p-2.5 font-semibold text-zinc-800">{row.f}</td>
                      {row.vals.map((val, j) => (
                        <td key={j} className={`text-center p-2.5 ${j === row.vals.length - 1 ? "bg-green-50/80" : ""}`}>
                          {renderCell(val, j === row.vals.length - 1)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex gap-4 mt-2 items-center">
            <div className="flex items-center gap-3 text-[12px] text-zinc-400"><span className="text-green-600 font-bold">&#10003;</span> tak <span className="text-zinc-200 font-bold">&#10007;</span> nie <span className="text-amber-500 font-bold">~</span> czesciowo</div>
            <div className="ml-auto text-[12px] text-zinc-400">Pelna analiza: trip.info.pl/konkurencja</div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 6 - Architektura i dane ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={6} totalSlides={TOTAL} criteria={[{ code: "K3", name: "Zakres i adekwatnosc prac (0-5)", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Architektura systemu i 67 zrodel danych</h2>
          <p className="text-[15px] text-zinc-500 mb-3">Wspolny rdzen danych, na nim moduly operacyjne - jeden model dla wszystkich</p>
          <MermaidDiagram className="mb-3 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:max-h-[240px]" chart={`flowchart LR
    subgraph dane [67 zrodel danych]
      D1["GUS, CWOH, BDL"]
      D2["GSM: Orange, T-Mobile"]
      D3["Karty: Visa, MC"]
      D4["OTA: Booking, Airbnb"]
      D5["Transport, Pogoda"]
    end
    subgraph rdzen [Rdzen danych - Lakehouse]
      R1["Medallion Architecture"]
      R2["Kontrakty danych + H3"]
    end
    subgraph moduly [Moduly operacyjne]
      M1["MAP"]
      M2["FORECAST"]
      M3["INDEX"]
      M4["ASYSTENT"]
      M5["API"]
      M6["ALERTS"]
    end
    subgraph kanaly [Kanaly dostepu]
      K1["TRIP APP - web"]
      K2["TRIP Mobile"]
    end
    dane --> rdzen --> moduly --> kanaly`} />
          <div className="grid grid-cols-3 gap-3">
            <Card className="border-green-200 shadow-none bg-green-50/60">
              <CardContent className="p-3">
                <p className="text-[14px] font-bold text-green-800 mb-1">Gotowe ~30-35 zrodel</p>
                <p className="text-[11px] text-green-700">GUS, IMGW, Google Trends, Eurostat, PKP, Flightradar24, Geoportal</p>
              </CardContent>
            </Card>
            <Card className="border-amber-200 shadow-none bg-amber-50/60">
              <CardContent className="p-3">
                <p className="text-[14px] font-bold text-amber-800 mb-1">Do negocjacji ~15-20</p>
                <p className="text-[11px] text-amber-700">Orange GSM, T-Mobile GSM, Visa, Mastercard, AirDNA, SentiOne</p>
              </CardContent>
            </Card>
            <Card className="border-blue-200 shadow-none bg-blue-50/60">
              <CardContent className="p-3">
                <p className="text-[14px] font-bold text-blue-800 mb-1">Plan B bez GSM/kart</p>
                <p className="text-[11px] text-blue-700">e-TOLL, Google Trends, Flightradar24, PKP, TRIP Mobile, social</p>
              </CardContent>
            </Card>
          </div>
          <div className="flex gap-3 mt-2">
            <div className="flex-1 gradient-bg rounded-xl px-4 py-2"><p className="text-[12px] text-zinc-700"><span className="font-bold">Wymagane wg wytycznych:</span> MAP, FORECAST, Mobile, API, Raporty</p></div>
            <div className="flex-1 gradient-bg rounded-xl px-4 py-2"><p className="text-[12px] text-zinc-700"><span className="font-bold">Nasze rozszerzenia:</span> INDEX, ASYSTENT, ALERTS, niepewnosc, optymalizacja kosztow</p></div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 7 - Harmonogram i kamienie milowe ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={7} totalSlides={TOTAL} criteria={[{ code: "K3", name: "Wykonalnosc i kamienie milowe (0-5)", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">3 fazy - kamienie milowe i kryteria przejscia</h2>
          <p className="text-[15px] text-zinc-500 mb-3">40 miesiecy &middot; ~28 FTE &middot; JETLABS + SGGW rownoleglo</p>
          <div className="flex gap-0 flex-1 min-h-0 items-stretch">
            <div className="flex-1 rounded-l-xl border-l-4 border-l-purple-400 bg-purple-50/30 p-3 flex flex-col">
              <div className="flex items-baseline gap-2 mb-0.5">
                <span className="text-[15px] font-extrabold text-zinc-800">FAZA I</span>
                <span className="text-[11px] text-zinc-400">M1-M6</span>
              </div>
              <p className="text-[16px] font-bold text-zinc-800 mb-2">Fundamenty</p>
              <div className="space-y-1 mb-2">
                {["Katalog 30-50 zrodel z Go/No-Go", "Architektura Medallion + H3", "Kontrakty danych (6 klas x 20 regul)", "Wireframes + user flows TRIP APP", "Feature store prototype", "Raport FTO"].map((t) => (
                  <p key={t} className="text-[11px] text-zinc-600 flex items-start gap-1.5"><span className="text-purple-400 mt-0.5">&#10003;</span>{t}</p>
                ))}
              </div>
              <div className="mt-auto space-y-1">
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Kamienie milowe</p>
                <p className="text-[10px] text-purple-700 font-semibold">&#9670; 11 artefaktow projektowych</p>
                <p className="text-[10px] text-purple-700 font-semibold">&#9670; Macierz decyzyjna zrodel</p>
              </div>
            </div>
            <div className="w-[60px] flex flex-col items-center justify-center flex-shrink-0 relative">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-zinc-200" />
              <div className="bg-[#0a0a0a] text-white rounded-full w-[44px] h-[44px] flex flex-col items-center justify-center z-10 shadow-lg">
                <span className="text-[8px] font-bold leading-tight">GATE</span>
                <span className="text-[7px] text-zinc-400">I &#8594; II</span>
              </div>
            </div>
            <div className="flex-1 bg-blue-50/30 border-l-4 border-l-blue-400 p-3 flex flex-col">
              <div className="flex items-baseline gap-2 mb-0.5">
                <span className="text-[15px] font-extrabold text-zinc-800">FAZA II</span>
                <span className="text-[11px] text-zinc-400">M7-M12</span>
              </div>
              <p className="text-[16px] font-bold text-zinc-800 mb-2">PoC i walidacja</p>
              <div className="space-y-1 mb-2">
                {["Prototyp TRIP APP + 12 scenariuszy e2e", "Pipeline ingestion → Lakehouse", "5 rodzin modeli (LSTM, TFT, GNN, SSM...)", "TRIP MAP - mapa ciepla PoC", "18 scenariuszy co-jesli", "Benchmark: 60 wynikow, 48 porownan"].map((t) => (
                  <p key={t} className="text-[11px] text-zinc-600 flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">&#10003;</span>{t}</p>
                ))}
              </div>
              <div className="mt-auto space-y-1">
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Kamienie milowe</p>
                <p className="text-[10px] text-blue-700 font-semibold">&#9670; KM1: MAPE@24h (GSM-only)</p>
                <p className="text-[10px] text-blue-700 font-semibold">&#9670; KM2: MAPE@30d (platnosci)</p>
                <p className="text-[10px] text-blue-700 font-semibold">&#9670; KM3: MAPE@1w, &#916;MAPE ≥5%</p>
              </div>
            </div>
            <div className="w-[60px] flex flex-col items-center justify-center flex-shrink-0 relative">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-zinc-200" />
              <div className="bg-[#0a0a0a] text-white rounded-full w-[44px] h-[44px] flex flex-col items-center justify-center z-10 shadow-lg">
                <span className="text-[8px] font-bold leading-tight">GATE</span>
                <span className="text-[7px] text-zinc-400">II &#8594; III</span>
              </div>
            </div>
            <div className="flex-1 rounded-r-xl bg-green-50/30 border-l-4 border-l-green-400 p-3 flex flex-col">
              <div className="flex items-baseline gap-2 mb-0.5">
                <span className="text-[15px] font-extrabold text-zinc-800">FAZA III</span>
                <span className="text-[11px] text-zinc-400">M13-M40</span>
              </div>
              <p className="text-[16px] font-bold text-zinc-800 mb-2">System produkcyjny</p>
              <div className="space-y-1 mb-2">
                {["Pelne dane od 4 dostawcow", "Modele DL na danych produkcyjnych", "TRIP Mobile (Android + iOS)", "TRIP ASYSTENT (lokalny LLM + RAG)", "Petla MLOps: drift, alerty", "Wdrozenie MSiT"].map((t) => (
                  <p key={t} className="text-[11px] text-zinc-600 flex items-start gap-1.5"><span className="text-green-500 mt-0.5">&#10003;</span>{t}</p>
                ))}
              </div>
              <div className="mt-auto space-y-1">
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Kamienie milowe</p>
                <p className="text-[10px] text-green-700 font-semibold">&#9670; MAPE ~4.76% (lit. ADE-TFT)</p>
                <p className="text-[10px] text-green-700 font-semibold">&#9670; SLA ≥99.5%, ≥100k uzytk.</p>
                <p className="text-[10px] text-green-700 font-semibold">&#9670; ≥90% pokrycia terytorialnego</p>
              </div>
            </div>
          </div>
          <div className="gradient-bg rounded-xl px-4 py-1.5 mt-2">
            <p className="text-[12px] text-zinc-700"><span className="font-bold">Kazde zadanie:</span> mierzalny kamien milowy + wplyw nieosiagniecia na kontynuacje projektu. Bramki jakosci: brak regresji metryk.</p>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 8 - Metodologia ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={8} totalSlides={TOTAL} criteria={[{ code: "K3", name: "Metodologia badawcza (0-5)", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Metodologia - DataOps, MLOps, wdrozenie</h2>
          <p className="text-[15px] text-zinc-500 mb-4">Iteracyjny cykl z bramkami jakosci, kontraktami danych i odtwarzalnoscia</p>
          <div className="flex gap-6 flex-1 min-h-0">
            <div className="flex-1 space-y-3">
              {[
                { n: "1", t: "Fuzja wielomodalnych danych", d: "GSM + kartowe + OTA + pogoda + transport w jednym modelu. Early/mid/late fusion, attention/gating." },
                { n: "2", t: "Kwantyfikacja niepewnosci", d: "Conformal prediction, MC-dropout, kalibracja PICP + MPIW. Jawne raportowanie CI." },
                { n: "3", t: "Benchmark jedno- vs wielozrodlowy", d: "5 rodzin modeli x 4 horyzonty. Marginalny wklad kazdej modalnosci zmierzony." },
                { n: "4", t: "RAG turystyczny z lokalnym LLM", d: "Baza wektorowa HNSW, nDCG@k benchmark, bezpieczne przetwarzanie lokalne." },
                { n: "5", t: "Optymalizacja kosztow danych", d: "Adaptacyjne probkowanie, degraded mode. 30-50% mniej danych, ≤10 p.p. MAPE." },
              ].map((item) => (
                <div key={item.n} className="flex items-start gap-3">
                  <SN n={item.n} />
                  <div>
                    <p className="text-[14px] font-bold text-zinc-800">{item.t}</p>
                    <p className="text-[12px] text-zinc-500">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="w-[380px] flex flex-col gap-3">
              <MermaidDiagram className="[&_svg]:max-w-full [&_svg]:h-auto [&_svg]:max-h-[180px]" chart={`flowchart LR
    A["DataOps"] --> B["MLOps"]
    B --> C["Deployment"]
    C -.->|"iteracja"| A`} />
              <Card className="border-0 shadow-none bg-[#0a0a0a] text-white flex-1">
                <CardContent className="p-4 flex flex-col justify-center h-full">
                  <p className="text-[15px] font-bold mb-2">BPR vs EPR</p>
                  <p className="text-[13px] text-zinc-300 leading-relaxed">Zad. 1-4 = <span className="gradient-text font-bold">badania przemyslowe</span> - nowa wiedza o laczeniu danych. Od Zad. 5 = prace rozwojowe budowane na tej wiedzy.</p>
                </CardContent>
              </Card>
              <Card className="border-zinc-200 shadow-none">
                <CardContent className="p-3">
                  <p className="text-[12px] text-zinc-600"><span className="font-bold text-zinc-800">Ryzyka:</span> 8 zidentyfikowanych ryzyk (R1-R8) z macierza prawdopodobienstwo/wplyw i plany B dla kazdego.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 9 - Kompetencje zespolu ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={9} totalSlides={TOTAL} criteria={[{ code: "K2", name: "Kompetencje i potencjal (0-5)", type: "scored" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Zespol - dlaczego potrafimy to zrealizowac</h2>
          <p className="text-[15px] text-zinc-500 mb-4">38 osob &middot; 28 FTE &middot; komplementarne kompetencje IT + nauka</p>
          <div className="flex gap-5 flex-1 min-h-0">
            <Card className="flex-1 border-purple-200 shadow-none bg-purple-50/30">
              <CardContent className="p-5">
                <p className="text-[18px] font-extrabold text-zinc-800 mb-3">JETLABS <span className="text-zinc-400 font-normal text-[14px]">(lider)</span></p>
                <div className="flex gap-4 mb-3">
                  <div className="text-center"><p className="text-[24px] font-extrabold text-[#0a0a0a]">17</p><p className="text-[12px] text-zinc-400">osob B+R</p></div>
                  <div className="text-center"><p className="text-[24px] font-extrabold text-[#0a0a0a]">3</p><p className="text-[12px] text-zinc-400">zarzadzajace</p></div>
                </div>
                <p className="text-[13px] text-zinc-600 mb-2">Architektura, system, wdrozenie, TRIP APP, Mobile, API</p>
                <div className="flex gap-2 flex-wrap">
                  {["ISO 27001", "INOVO Fund III", "Hydrostrateg 25 mln", "200 klientow HoReCa", "KRGiC"].map((b) => (
                    <Badge key={b} variant="outline" className="text-[10px] rounded-full px-2 py-0.5 border-zinc-200 text-zinc-500">{b}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="flex-1 border-blue-200 shadow-none bg-blue-50/30">
              <CardContent className="p-5">
                <p className="text-[18px] font-extrabold text-zinc-800 mb-3">SGGW <span className="text-zinc-400 font-normal text-[14px]">(konsorcjant)</span></p>
                <div className="flex gap-4 mb-3">
                  <div className="text-center"><p className="text-[24px] font-extrabold text-[#0a0a0a]">21</p><p className="text-[12px] text-zinc-400">osob B+R</p></div>
                  <div className="text-center"><p className="text-[24px] font-extrabold text-[#0a0a0a]">10,64</p><p className="text-[12px] text-zinc-400">FTE</p></div>
                </div>
                <p className="text-[13px] text-zinc-600 mb-2">Modele DL, prognozowanie, walidacja, kwantyfikacja niepewnosci</p>
                <div className="flex gap-2 flex-wrap">
                  {["h-index: 20", "7 proj. >74 mln", "16 prof./dr hab."].map((b) => (
                    <Badge key={b} variant="outline" className="text-[10px] rounded-full px-2 py-0.5 border-zinc-200 text-zinc-500">{b}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="w-[200px] flex-shrink-0 flex flex-col gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/trip/Group 2605.png" alt="Zespol" className="w-full h-auto rounded-xl" />
              <div className="flex items-center gap-2 flex-wrap justify-center">
                {[
                  { src: "/trip/image 55.png", alt: "Nethone" },
                  { src: "/trip/image 56.png", alt: "Google" },
                  { src: "/trip/image 49.png", alt: "Oxford" },
                  { src: "/trip/image 50.png", alt: "TU Delft" },
                  { src: "/trip/image 52.png", alt: "PW" },
                ].map((logo) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={logo.alt} src={logo.src} alt={logo.alt} className="h-[14px] w-auto object-contain opacity-70" />
                ))}
              </div>
            </div>
          </div>
          <Card className="border-zinc-100 shadow-none mt-3">
            <CardContent className="p-3">
              <p className="text-[13px] text-zinc-600"><span className="font-bold text-zinc-800">Komplementarnosc:</span> JETLABS = inzynieria systemow + branza HoReCa. SGGW = modele AI/ML + walidacja naukowa. Wspolpraca z uczelnia potwierdzona.</p>
            </CardContent>
          </Card>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 10 - Wdrozenie i korzysci ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={10} totalSlides={TOTAL} criteria={[{ code: "K4", name: "Korzysci z wdrozenia (0-1)", type: "extra" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Wdrozenie i korzysci - kto zyskuje i jak</h2>
          <p className="text-[15px] text-zinc-500 mb-3">Data wdrozenia: 2030 &middot; MSiT = Uprawniony &middot; Konsorcjum = produkty na TRIP API</p>
          <div className="flex gap-5 flex-1 min-h-0">
            <div className="flex-1 flex flex-col gap-3">
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold">Korzysci spoleczne</p>
              <div className="space-y-1.5">
                {[
                  "Lepsze zarzadzanie ruchem - mniej przeciazen i konfliktow",
                  "Evidence-based policy zamiast intuicji",
                  "Wieksza odpornosc sektora na kryzysy",
                ].map((s) => (
                  <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />{s}</p>
                ))}
              </div>
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold mt-1">Korzysci ekonomiczne</p>
              <div className="space-y-1.5">
                {[
                  "5-10% lepsza efektywnosc wydatkow publicznych na turystyke",
                  "2-3% wzrost przychodow firm korzystajacych z TRIP",
                  "Nowa linia produktowa: TRIP Local, panele JST, SaaS HoReCa",
                ].map((s) => (
                  <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />{s}</p>
                ))}
              </div>
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold mt-1">Korzysci srodowiskowe</p>
              <div className="space-y-1.5">
                {[
                  "Ograniczenie presji na wrazliwe obszary - parki, centra miast",
                  "Efektywniejszy transport - redukcja CO2",
                ].map((s) => (
                  <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />{s}</p>
                ))}
              </div>
            </div>
            <div className="w-[420px] flex flex-col gap-3">
              <p className="text-[13px] text-zinc-400 uppercase tracking-widest font-bold">Model wdrozenia i przychody</p>
              <div className="space-y-2">
                {[
                  { label: "MSiT (Uprawniony)", desc: "Wdrozenie krajowej platformy. Wlasnosc PWI." },
                  { label: "TRIP Local / panele JST", desc: "40-120 tys. PLN wdrozenie + 8-25 tys. PLN/rok" },
                  { label: "SaaS dla HoReCa i operatorow", desc: "30-90 tys. PLN/rok abonament" },
                  { label: "Szkolenia i doradztwo", desc: "8-15 tys. PLN/dzien" },
                ].map((item) => (
                  <div key={item.label} className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-100">
                    <p className="text-[13px] font-bold text-zinc-800">{item.label}</p>
                    <p className="text-[11px] text-zinc-500">{item.desc}</p>
                  </div>
                ))}
              </div>
              <Card className="border-0 shadow-none bg-[#0a0a0a] text-white mt-auto">
                <CardContent className="p-3">
                  <p className="text-[13px] font-medium">Projekcja 5 lat: 20-30 JST + 150-250 klientow B2B. <span className="gradient-text font-bold">~50 listow intencyjnych</span> (Lewiatan, Zywiec, Anders...)</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 11 - PWI, etyka AI, bezpieczenstwo ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={11} totalSlides={TOTAL} criteria={[{ code: "KD3", name: "PWI", type: "access" }, { code: "KD4", name: "Etyka AI", type: "access" }]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Bezpieczenstwo, etyka AI i prawa wlasnosci intelektualnej</h2>
          <p className="text-[15px] text-zinc-500 mb-4">Trzy krytyczne tematy - proaktywna odpowiedz</p>
          <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4 flex flex-col h-full">
                <p className="text-[17px] font-bold text-zinc-800 mb-3">PWI i czystosc patentowa</p>
                <div className="space-y-2">
                  {["Ochrona: prawo autorskie (nie patent)", "Analiza FTO: USPTO, EPO, WIPO - brak blokad", "NDA + kontrola publikacji + need-to-know", "Przeniesienie PWI na Uprawnionego (MSiT)", "Scenariusz bez fazy II/III: licencja nieodplatna"].map((s) => (
                    <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />{s}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4 flex flex-col h-full">
                <p className="text-[17px] font-bold text-zinc-800 mb-3">Etyka AI</p>
                <div className="space-y-2">
                  {["AI Act: DSS, ograniczone ryzyko", "LLM dziala lokalnie - zero danych na zewnatrz", "100% przetwarzania w EOG", "Privacy-by-design: agregacja, anonimizacja", "k-anonimowsc: min. 50 osob", "DPIA od Fazy I"].map((s) => (
                    <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />{s}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/trip/image 66.png" alt="ISO" className="h-[24px] w-auto" />
                  <p className="text-[17px] font-bold text-zinc-800">Bezpieczenstwo</p>
                </div>
                <div className="space-y-2">
                  {["ISO 27001 - juz posiadane", "ISO 42001 - etapowo", "RBAC, szyfrowanie, audyt", "Izolacja srodowisk, zarzadzanie sekretami", "Monitoring end-to-end (Prometheus/Grafana)"].map((s) => (
                    <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />{s}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="border-0 shadow-none bg-[#0a0a0a] text-white mt-3">
            <CardContent className="p-3">
              <p className="text-[13px] leading-relaxed font-medium">
                Brak blokad patentowych. System <span className="gradient-text font-bold">bezpieczny i wiarygodny</span> wg AI Act. LLM lokalnie, zero danych na zewnatrz, 100% w EOG.
              </p>
            </CardContent>
          </Card>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 12 - Rownosc, zrownowazone, konsorcjum, dyfuzja ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={12} totalSlides={TOTAL} criteria={[
          { code: "KD5", name: "Dyfuzja", type: "access" },
          { code: "KD6", name: "Rownosc szans", type: "access" },
          { code: "KD7", name: "Zrownowazony rozwoj", type: "access" },
          { code: "K6", name: "Konsorcjum", type: "extra" },
        ]} />
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-1 leading-tight">Konsorcjum, rownosc szans, zrownowazony rozwoj i dyfuzja</h2>
          <p className="text-[15px] text-zinc-500 mb-4">Kryteria TAK/NIE - spelnienie</p>
          <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4">
                <p className="text-[16px] font-bold text-zinc-800 mb-3">K6: Konsorcjum</p>
                <div className="space-y-2">
                  <p className="text-[13px] text-zinc-600">JETLABS (MŚP, lider) + SGGW (uczelnia, konsorcjant) = konsorcjum nauka-biznes.</p>
                  <p className="text-[13px] text-zinc-600">Komplementarnosc: JETLABS = inzynieria + branza, SGGW = modele + walidacja naukowa.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4">
                <p className="text-[16px] font-bold text-zinc-800 mb-3">KD5: Efekt dyfuzji</p>
                <div className="space-y-2">
                  <p className="text-[13px] text-zinc-600">Nie dotyczy (konsorcjum MŚP + uczelnia) - brak obowiazku.</p>
                  <p className="text-[13px] text-zinc-600">Jednoczesnie: wspolpraca z organizacjami (Lewiatan, KRGiC, ROT/LOT) zapewnia naturalny efekt dyfuzji.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4">
                <p className="text-[16px] font-bold text-zinc-800 mb-3">KD6: Rownosc szans</p>
                <div className="space-y-2">
                  {[
                    "TRIP APP/Mobile: WCAG 2.1 AA - dostepnosc dla osob z niepelnosprawnosciami",
                    "Brak dyskryminacji w algorytmach - dane zagregowane, brak profilowania osobistego",
                    "Rekrutacja kadry: rownosc plci i niedyskryminacja",
                    "Interfejs konwersacyjny: obniza bariery dla uzytkownikow nietechnicznych",
                  ].map((s) => (
                    <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />{s}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none border-zinc-200">
              <CardContent className="p-4">
                <p className="text-[16px] font-bold text-zinc-800 mb-3">KD7: Zrownowazony rozwoj</p>
                <div className="space-y-2">
                  {[
                    "Ograniczenie presji na wrazliwe obszary przyrodnicze",
                    "Redukcja CO2 przez lepsze planowanie transportu turystycznego",
                    "Wsparcie zrownowazonego rozlozenia ruchu - mniej przeciazen",
                    "Optymalizacja kosztow danych - mniej zasobow obliczeniowych",
                  ].map((s) => (
                    <p key={s} className="text-[12px] text-zinc-600 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />{s}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <SlideFooter />
      </div>

      {/* ===== SLIDE 13 - Podsumowanie ===== */}
      <div className="slide-16-9">
        <SlideHeader slideNum={13} totalSlides={TOTAL} criteria={[{ code: "KD2", name: "Budzet", type: "access" }]} />
        <div className="flex-1 flex gap-8 min-h-0">
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-[28px] font-extrabold text-[#0a0a0a] mb-5 leading-tight">Podsumowanie - karta wynikow eksperta</h2>
            <div className="space-y-3 mb-5">
              {[
                { code: "K1", name: "Innowacyjnosc", answer: "Produktowa, skala europejska/swiatowa. 67 zrodel, fuzja wielomodalna, krajowy system.", target: "5/5" },
                { code: "K2", name: "Kompetencje", answer: "38 osob, 28 FTE, ISO 27001, Hydrostrateg, 16 prof/dr hab. Komplementarnosc IT+nauka.", target: "5/5" },
                { code: "K3", name: "Zakres prac", answer: "3 fazy, mierzalne KM, quality gates, metodologia DataOps/MLOps, 8 ryzyk z planem B.", target: "5/5" },
                { code: "K4", name: "Korzysci wdrozenia", answer: "Spoleczne + ekonomiczne + srodowiskowe. Model biznesowy, 50 listow intencyjnych.", target: "1/1" },
                { code: "K5", name: "Wartosc naukowa", answer: "5 nowych elementow ponad stan wiedzy (Frascati). Benchmark, fuzja, niepewnosc, RAG.", target: "1/1" },
                { code: "K6", name: "Konsorcjum", answer: "JETLABS (MŚP) + SGGW (uczelnia) = wspolpraca nauka-biznes.", target: "1/1" },
              ].map((item) => (
                <div key={item.code} className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-[56px] h-7 rounded-lg bg-[#0a0a0a] text-white text-[11px] font-bold flex-shrink-0">{item.code}</span>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-zinc-800">{item.name}: <span className="text-green-600">{item.target}</span></p>
                    <p className="text-[12px] text-zinc-500">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {["trip.info.pl", "trip.info.pl/dane", "trip.info.pl/konkurencja"].map((url) => (
                <Badge key={url} variant="outline" className="text-[12px] font-medium rounded-full px-3 py-1.5 border-zinc-200 text-zinc-500">{url}</Badge>
              ))}
            </div>
          </div>
          <div className="w-[380px] flex-shrink-0 flex flex-col items-center justify-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/trip/image 2.png" alt="TRIP APP" className="w-full h-auto drop-shadow-2xl" />
            <Card className="border-0 shadow-none bg-[#0a0a0a] text-white w-full">
              <CardContent className="p-4 text-center">
                <p className="text-[13px] text-zinc-400 mb-1">~31,5 mln PLN &middot; 40 mies. &middot; JETLABS ~14,3 mln + SGGW ~17,1 mln</p>
                <p className="text-[20px] font-extrabold gradient-text mb-1">Dziekujemy.</p>
                <p className="text-[14px] text-zinc-400">Jestesmy gotowi na pytania.</p>
              </CardContent>
            </Card>
          </div>
        </div>
        <SlideFooter />
      </div>
    </div>
  );
}
