"use client";

import Image from "next/image";
import { useState } from "react";

type Lang = "en" | "pl";

const t = {
  en: {
    printBtn: "Print / Save as PDF",
    badge: "For restaurants across Europe",
    heroTitle1: "Every Instagram post can drive a",
    heroTitle2: "check",
    heroDesc1: "mysite.ai",
    heroDesc2: "empowers restaurants to leverage social media, ads, and their website - AI-powered tools simplify the work, while",
    heroDesc3: "you stay in control",
    statGuests: "more guests in 4 weeks",
    statSaved: "saved per week",
    statClicks: "ad clicks",
    statCustomers: "new customers",
    darkBar: "Social posts, Meta Ads, website with attribution, and reports - we help you see what drives revenue, without taking control of your brand.",
    trustedBy: "Trusted by restaurants including",
    howItWorks: "How it works",
    howTitle1: "Three areas where we",
    howTitle2: "support your restaurant",
    howDesc: "You don\u2019t need to be a marketing expert - we provide the tools, AI, and support so you can move faster and with more confidence.",
    step1Title: "Social Media",
    step1Body: "AI suggests topics and drafts visuals and captions - you approve and publish. We never \u201Crun your profile for you.\u201D",
    step1Detail: "Facebook + Instagram \u00B7 Your approval",
    step2Title: "Ads & Reporting",
    step2Body: "We help set up and optimize Meta campaigns around your location. Targeting and budget suggestions - always your call.",
    step2Detail: "Meta Ads \u00B7 AI recommendations \u00B7 Reports",
    step3Title: "Websites",
    step3Body: "We support you with a website featuring your menu, reservations, and campaign tracking - so you can see the path from click to visit.",
    step3Detail: "Attribution \u00B7 Analytics \u00B7 Tech support",
    socialLabel: "Social Media",
    socialTitle1: "Manage your social media",
    socialTitle2: "from a single dashboard",
    socialDesc: "AI helps create graphics from your venue photos and draft captions - you decide when and what to publish.",
    socialFeatures: ["Enhance photos with one click", "Banners and graphics without a designer", "AI-assisted caption writing", "Publication calendar and auto-scheduling"],
    before: "Before",
    after: "After",
    adsLabel: "Ads & Reporting",
    adsTitle1: "Advertising with",
    adsTitle2: "intelligent support",
    adsDesc: "AI assists with optimization and suggests changes based on data from hundreds of restaurants - budget and strategic decisions are always yours.",
    adsFeatures: ["Strategies tailored to each location", "Hyper-targeting around your restaurant", "Optimization suggestions - no pressure", "Weekly report: spend, clicks, visits", "Full visibility from ad click to check"],
    weeklyReport: "Weekly Report",
    revFromAds: "Revenue from ads",
    clicks: "Clicks",
    adSpend: "Ad spend",
    hyperLocal: "Hyper-local targeting",
    hyperLocalDesc: "AI matches audiences to people near your venue",
    websitesLabel: "Websites",
    websitesTitle1: "Websites that",
    websitesTitle2: "turn clicks into guests",
    websitesDesc: "We help you deploy a website with your menu, reservations, and campaign tracking.",
    websitesFeatures: ["Conversion and traffic source tracking", "Meta Ads integration", "Weekly analytics dashboard", "Events and reservations from your site"],
    caseReservation: "Reservation and campaign tracking",
    caseAds: "Meta Ads + weekly reports",
    weeklyReports: "Weekly Reports",
    visitsWeek: "visits/week",
    adClicks: "ad clicks",
    perClicks: "per 1,000 clicks",
    visitGrowth: "visit growth",
    pricing: "Pricing",
    pricingTitle: "Choose the right plan for your restaurant",
    pricingCommit: "12-month commitment \u00B7 billed monthly",
    proLite: "Pro Lite",
    venue1: "1 venue",
    proLiteDesc: "One restaurant, one address.",
    proLiteFeatures: ["Posts on FB and IG", "AI graphics and banners", "Caption assistant", "Publication calendar", "Meta Ads"],
    proLiteLimit: "Limit: 20 posts/mo",
    proUnlimited: "Pro Unlimited",
    popular: "Popular",
    proUnlimitedDesc: "Unlimited social, multiple venues.",
    proUnlimitedFeatures: ["Everything in Pro Lite, plus:", "Unlimited access", "Multiple FB/IG profiles", "Per-location ad strategies", "Step-by-step assistant", "Specialist support"],
    concierge: "Concierge",
    premium: "Premium",
    conciergeDesc: "Dedicated team prepares your campaigns.",
    conciergeFeatures: ["Everything in Pro Unlimited, plus:", "Account manager + ads specialist", "15 post proposals/mo", "Website support included", "Photo session support", "Reports and recommendations"],
    mo: "/mo",
    ctaTitle: "Ready to see it in action?",
    ctaDesc1: "Visit",
    ctaDesc2: "or get in touch directly:",
    footerExclusive: "Exclusive for TheFork partners",
    footerCode: "Use code",
    footerFree: "at sign-up for",
    footerFreeB: "1 month free",
    footerFreeEnd: "on any plan",
    footerConfidential: "Confidential - mysite.ai x TheFork",
  },
  pl: {
    printBtn: "Drukuj / Zapisz PDF",
    badge: "Dla restauracji w ca\u0142ej Europie",
    heroTitle1: "Ka\u017Cdy post na Instagramie mo\u017Ce przynie\u015B\u0107",
    heroTitle2: "rachunek",
    heroDesc1: "mysite.ai",
    heroDesc2: "pomaga restauracjom wykorzysta\u0107 social media, reklamy i stron\u0119 www - narz\u0119dzia AI upraszczaj\u0105 prac\u0119, a",
    heroDesc3: "Ty zachowujesz kontrol\u0119",
    statGuests: "wi\u0119cej go\u015Bci w 4 tygodnie",
    statSaved: "zaoszcz\u0119dzone tygodniowo",
    statClicks: "klikni\u0119\u0107 w reklamy",
    statCustomers: "nowych klient\u00F3w",
    darkBar: "Posty, Meta Ads, strona z atrybucj\u0105 i raporty - pomagamy zobaczy\u0107, co przynosi przychody, bez przejmowania kontroli nad Twoj\u0105 mark\u0105.",
    trustedBy: "Zaufali nam m.in.",
    howItWorks: "Jak to dzia\u0142a",
    howTitle1: "Trzy obszary, w kt\u00F3rych",
    howTitle2: "wspieramy Twoj\u0105 restauracj\u0119",
    howDesc: "Nie musisz by\u0107 ekspertem od marketingu - dostarczamy narz\u0119dzia, AI i wsparcie, \u017Ceby\u015B dzia\u0142a\u0142 szybciej i pewniej.",
    step1Title: "Social Media",
    step1Body: "AI podpowiada tematy i tworzy grafiki oraz opisy - Ty zatwierdzasz i publikujesz. Nigdy nie \u201Eprowadzimy profilu za Ciebie.\u201D",
    step1Detail: "Facebook + Instagram \u00B7 Twoja zgoda",
    step2Title: "Reklamy i raporty",
    step2Body: "Pomagamy ustawi\u0107 i optymalizowa\u0107 kampanie Meta wok\u00F3\u0142 Twojej lokalizacji. Sugestie targetowania i bud\u017Cetu - decyzja zawsze Twoja.",
    step2Detail: "Meta Ads \u00B7 Rekomendacje AI \u00B7 Raporty",
    step3Title: "Strony www",
    step3Body: "Wspieramy Ci\u0119 stron\u0105 z menu, rezerwacjami i \u015Bledzeniem kampanii - widzisz \u015Bcie\u017Ck\u0119 od klikni\u0119cia do wizyty.",
    step3Detail: "Atrybucja \u00B7 Analityka \u00B7 Wsparcie techniczne",
    socialLabel: "Social Media",
    socialTitle1: "Zarz\u0105dzaj social mediami",
    socialTitle2: "z jednego panelu",
    socialDesc: "AI pomaga tworzy\u0107 grafiki ze zdj\u0119\u0107 Twojego lokalu i pisze opisy - Ty decydujesz, kiedy i co publikowa\u0107.",
    socialFeatures: ["Ulepszanie zdj\u0119\u0107 jednym klikni\u0119ciem", "Bannery i grafiki bez grafika", "Asystent AI do opis\u00F3w", "Kalendarz publikacji i auto-planowanie"],
    before: "Przed",
    after: "Po",
    adsLabel: "Reklamy i raporty",
    adsTitle1: "Reklamy z",
    adsTitle2: "inteligentnym wsparciem",
    adsDesc: "AI pomaga w optymalizacji i sugeruje zmiany na podstawie danych z setek restauracji - decyzje bud\u017Cetowe i strategiczne zawsze Twoje.",
    adsFeatures: ["Strategie dopasowane do lokalizacji", "Hyper-targeting wok\u00F3\u0142 restauracji", "Sugestie optymalizacji - bez presji", "Raport tygodniowy: wydatki, klikni\u0119cia, wizyty", "Pe\u0142na widoczno\u015B\u0107 od klikni\u0119cia do rachunku"],
    weeklyReport: "Raport tygodniowy",
    revFromAds: "Przych\u00F3d z reklam",
    clicks: "Klikni\u0119cia",
    adSpend: "Wydatki na reklamy",
    hyperLocal: "Hyper-lokalne targetowanie",
    hyperLocalDesc: "AI dopasowuje odbiorc\u00F3w do os\u00F3b w pobli\u017Cu Twojego lokalu",
    websitesLabel: "Strony www",
    websitesTitle1: "Strony, kt\u00F3re",
    websitesTitle2: "zamieniaj\u0105 klikni\u0119cia w go\u015Bci",
    websitesDesc: "Pomagamy uruchomi\u0107 stron\u0119 z menu, rezerwacjami i \u015Bledzeniem kampanii.",
    websitesFeatures: ["\u015Aledzenie konwersji i \u017Ar\u00F3de\u0142 ruchu", "Integracja z Meta Ads", "Tygodniowy dashboard analityczny", "Wydarzenia i rezerwacje ze strony"],
    caseReservation: "Rezerwacje i \u015Bledzenie kampanii",
    caseAds: "Meta Ads + raporty tygodniowe",
    weeklyReports: "Raporty tygodniowe",
    visitsWeek: "wizyt/tydzie\u0144",
    adClicks: "klikni\u0119\u0107 w reklamy",
    perClicks: "za 1000 klikni\u0119\u0107",
    visitGrowth: "wzrost wizyt",
    pricing: "Cennik",
    pricingTitle: "Wybierz plan odpowiedni dla Twojej restauracji",
    pricingCommit: "Zobowi\u0105zanie na 12 miesi\u0119cy \u00B7 p\u0142atno\u015B\u0107 miesi\u0119czna",
    proLite: "Pro Lite",
    venue1: "1 lokal",
    proLiteDesc: "Jedna restauracja, jeden adres.",
    proLiteFeatures: ["Posty na FB i IG", "Grafiki AI i bannery", "Asystent opis\u00F3w", "Kalendarz publikacji", "Meta Ads"],
    proLiteLimit: "Limit: 20 post\u00F3w/mies.",
    proUnlimited: "Pro Unlimited",
    popular: "Popularny",
    proUnlimitedDesc: "Bez limit\u00F3w, wiele lokali.",
    proUnlimitedFeatures: ["Wszystko z Pro Lite, plus:", "Dost\u0119p bez limit\u00F3w", "Wiele profili FB/IG", "Strategie reklamowe per lokalizacja", "Asystent krok po kroku", "Wsparcie specjalisty"],
    concierge: "Concierge",
    premium: "Premium",
    conciergeDesc: "Dedykowany zesp\u00F3\u0142 przygotowuje kampanie.",
    conciergeFeatures: ["Wszystko z Pro Unlimited, plus:", "Opiekun konta + specjalista ads", "15 propozycji post\u00F3w/mies.", "Wsparcie strony www w cenie", "Wsparcie sesji zdj\u0119ciowej", "Raporty i rekomendacje"],
    mo: "/mies.",
    ctaTitle: "Chcesz zobaczy\u0107, jak to dzia\u0142a?",
    ctaDesc1: "Wejd\u017A na",
    ctaDesc2: "lub skontaktuj si\u0119 bezpo\u015Brednio:",
    footerExclusive: "Oferta wy\u0142\u0105cznie dla partner\u00F3w TheFork",
    footerCode: "U\u017Cyj kodu",
    footerFree: "przy rejestracji -",
    footerFreeB: "1 miesi\u0105c gratis",
    footerFreeEnd: "na dowolny pakiet",
    footerConfidential: "Poufne - mysite.ai x TheFork",
  },
} as const;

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

function TheForkLogo() {
  return (
    <svg width="100" height="28" viewBox="0 0 200 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50.4 8.4h-8.4v4.8H34.8V8.4h-8.4v4.8h-4.8v8.4h4.8v21.6c0 2.4 2.4 4.8 4.8 4.8h14.4c2.4 0 4.8-2.4 4.8-4.8V21.6h4.8v-8.4h-4.8V8.4zM42 43.2h-7.2V21.6H42v21.6z" fill="#00665C"/>
      <path d="M72 18h-4.8v-4.8H60v4.8h-2.4v7.2H60v10.8c0 1.2 0 2.4 1.2 3.6.6.6 1.8 1.2 3.6 1.2h4.8v-7.2H68V25.2h4V18z" fill="#00665C"/>
      <path d="M88.8 16.8c-9.6 0-14.4 7.2-14.4 12.6v.6c0 5.4 4.8 12.6 14.4 12.6S103.2 35.4 103.2 30v-.6c0-5.4-4.8-12.6-14.4-12.6zm0 18.6c-3 0-6-2.4-6-6s3-6 6-6 6 2.4 6 6-3 6-6 6z" fill="#00665C"/>
      <path d="M116.4 18c-1.8 0-3.6.6-4.8 1.2V18h-7.2v24h8.4v-12c0-2.4 1.8-4.2 3.6-4.2v-7.8z" fill="#00665C"/>
      <path d="M130.8 8.4h-8.4v33.6h8.4V31.2l7.2 10.8h9.6L138 28.8l9.6-10.8h-9.6l-7.2 9V8.4z" fill="#00665C"/>
      <text x="26" y="54" fontFamily="system-ui,sans-serif" fontSize="7" fontWeight="600" fill="#00665C" letterSpacing="0.5">TheFork</text>
    </svg>
  );
}

function PageHeader({ pageNum, totalPages }: { pageNum: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-between mb-5 flex-shrink-0">
      <div className="flex items-center gap-3">
        <MysiteLogo size="small" />
        <span className="text-[10px] text-zinc-300 font-medium">&times;</span>
        <TheForkLogo />
      </div>
      <span className="text-xs text-zinc-400 font-medium">{pageNum} / {totalPages}</span>
    </div>
  );
}

function PageFooter({ l }: { l: typeof t.en }) {
  return (
    <div className="mt-auto pt-3 flex flex-col gap-2 flex-shrink-0">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2">
        <div className="flex items-center gap-2 text-[10px] text-emerald-800">
          <TheForkLogo />
          <span className="font-semibold">{l.footerExclusive}</span>
          <span className="text-emerald-600">|</span>
          <span>{l.footerCode}</span>
          <span className="font-mono font-bold tracking-wider text-[11px]">THEFORK</span>
          <span>{l.footerFree} <strong>{l.footerFreeB}</strong> {l.footerFreeEnd}</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-400">{l.footerConfidential}</span>
        <span className="text-[10px] text-zinc-400">mysite.ai &copy; 2026</span>
      </div>
    </div>
  );
}

const TOTAL_PAGES = 3;
const dc = "[font-family:var(--font-global-tips-display),system-ui,sans-serif]";

export default function TheForkPartnershipPage() {
  const [lang, setLang] = useState<Lang>("en");
  const l = t[lang];

  return (
    <div className="min-h-screen bg-zinc-100 py-10 flex flex-col items-center gap-10 font-sans print-wrapper">
      <div className="no-print fixed top-6 left-6 z-50">
        <button
          onClick={() => setLang(lang === "en" ? "pl" : "en")}
          className="bg-white border border-zinc-200 text-zinc-700 px-4 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-50 transition-colors cursor-pointer flex items-center gap-2"
        >
          <span className="text-base">{lang === "en" ? "\uD83C\uDDF5\uD83C\uDDF1" : "\uD83C\uDDEC\uD83C\uDDE7"}</span>
          {lang === "en" ? "Polski" : "English"}
        </button>
      </div>
      <div className="no-print fixed top-6 right-6 z-50">
        <button className="bg-[#0a0a0a] text-white px-6 py-2.5 rounded-full text-sm font-medium shadow-lg hover:bg-zinc-800 transition-colors cursor-pointer" onClick={() => window.print()}>{l.printBtn}</button>
      </div>

      {/* ===== PAGE 1 ===== */}
      <div className="a4-page">
        <PageHeader pageNum={1} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <div className="grid grid-cols-[1fr,auto] gap-6 items-start mb-5">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-2.5 py-1 text-[9px] font-medium text-[#5a5750]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {l.badge}
              </div>
              <h1 className={`${dc} text-[26px] font-semibold leading-[1.12] tracking-tight mb-3`}>
                {l.heroTitle1}{" "}
                <span className="rounded bg-[#0a0a0a] px-1.5 py-0.5 text-white">&euro;35</span> {l.heroTitle2}
              </h1>
              <p className="text-[12px] leading-relaxed text-[#5a5750] max-w-[380px]">
                <strong className="font-semibold text-[#0a0a0a]">{l.heroDesc1}</strong> {l.heroDesc2} <strong className="font-semibold text-[#0a0a0a]">{l.heroDesc3}</strong>.
              </p>
            </div>
            <div className="w-[185px] flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5">
                  <p className="text-[18px] font-extrabold tracking-tight text-emerald-600 leading-none">+30<span className="text-[11px]">%</span></p>
                  <p className="mt-1 text-[9px] text-[#5a5750]">{l.statGuests}</p>
                </div>
                <div className="rounded-lg border border-[#e4e2de] bg-white px-3 py-2.5">
                  <p className="text-[18px] font-extrabold tracking-tight leading-none">8h</p>
                  <p className="mt-1 text-[9px] text-[#9e9b95]">{l.statSaved}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#e4e2de] bg-white px-3 py-2.5">
                  <p className="text-[18px] font-extrabold tracking-tight leading-none">2,041</p>
                  <p className="mt-1 text-[9px] text-[#9e9b95]">{l.statClicks}</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5">
                  <p className="text-[18px] font-extrabold tracking-tight text-emerald-600 leading-none">442</p>
                  <p className="mt-1 text-[9px] text-[#5a5750]">{l.statCustomers}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-[#0a0a0a] px-4 py-3 text-[11px] leading-relaxed text-white mb-5">
            {l.darkBar}
          </div>

          <div className="border-t border-[#e4e2de] pt-3 mb-5">
            <p className="mb-1.5 text-[9px] font-medium uppercase tracking-wider text-[#9e9b95]">{l.trustedBy}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-[11px] font-semibold text-[#9e9b95]">
              {["Soto Sushi", "Restauracja Avangarda", "El Patron Food Hall", "White Bear Coffee", "Kreska M\u0105ki", "\u017Bywiec Pub"].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          </div>

          <div className="w-8 h-[2px] bg-[#0a0a0a] rounded-full mb-4" />

          <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">{l.howItWorks}</p>
          <h2 className={`${dc} text-[19px] font-semibold leading-tight tracking-tight mb-2`}>
            {l.howTitle1}{" "}
            <span className="rounded bg-[#0a0a0a] px-1 py-0.5 text-white">{l.howTitle2}</span>
          </h2>
          <p className="text-[11px] text-[#5a5750] leading-relaxed mb-4 max-w-[460px]">
            {l.howDesc}
          </p>

          <div className="grid grid-cols-3 gap-2.5 flex-1">
            {[
              { n: "1", title: l.step1Title, body: l.step1Body, detail: l.step1Detail },
              { n: "2", title: l.step2Title, body: l.step2Body, detail: l.step2Detail },
              { n: "3", title: l.step3Title, body: l.step3Body, detail: l.step3Detail },
            ].map((s) => (
              <div key={s.n} className="rounded-xl border border-[#e4e2de] bg-[#f8f8f7] p-3.5">
                <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#e4e2de] text-[10px] font-bold text-[#9e9b95]">{s.n}</div>
                <h3 className="mb-1 text-[12px] font-bold tracking-tight">{s.title}</h3>
                <p className="text-[9px] leading-relaxed text-[#5a5750]">{s.body}</p>
                <p className="mt-1 text-[8px] text-[#9e9b95]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <PageFooter l={l} />
      </div>

      {/* ===== PAGE 2 ===== */}
      <div className="a4-page">
        <PageHeader pageNum={2} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <div className="grid grid-cols-2 gap-5 items-start mb-7">
            <div>
              <span className="mb-2 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#5a5750]">{l.socialLabel}</span>
              <h3 className={`${dc} mb-2 text-[17px] font-semibold leading-tight tracking-tight`}>
                {l.socialTitle1}<br />
                <span className="rounded bg-[#0a0a0a] px-1 py-0.5 text-white text-[15px]">{l.socialTitle2}</span>
              </h3>
              <p className="mb-3 text-[11px] leading-relaxed text-[#5a5750]">
                {l.socialDesc}
              </p>
              <ul className="flex flex-col gap-1.5 text-[11px] text-[#5a5750]">
                {l.socialFeatures.map((f) => (
                  <li key={f} className="flex gap-2"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-0.5 overflow-hidden rounded-xl border border-[#e4e2de] bg-[#0a0a0a]">
              <figure className="relative aspect-[9/16] w-full overflow-hidden">
                <Image src="/global-tips/post-przed.png" alt={l.before} fill className="object-cover object-[50%_56%] scale-[1.12]" sizes="150px" />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2 text-center text-[10px] font-medium text-white">{l.before}</figcaption>
              </figure>
              <figure className="relative aspect-[9/16] w-full overflow-hidden">
                <Image src="/global-tips/post-po.png" alt={l.after} fill className="object-cover object-[50%_48%] scale-[1.12]" sizes="150px" />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2 text-center text-[10px] font-medium text-white">{l.after}</figcaption>
              </figure>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#e4e2de] mb-7" />

          <div className="grid grid-cols-2 gap-5 items-start flex-1">
            <div>
              <span className="mb-2 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#5a5750]">{l.adsLabel}</span>
              <h3 className={`${dc} mb-2 text-[17px] font-semibold leading-tight tracking-tight`}>
                {l.adsTitle1}{" "}
                <span className="rounded bg-[#0a0a0a] px-1 py-0.5 text-white text-[15px]">{l.adsTitle2}</span>
              </h3>
              <p className="mb-3 text-[11px] leading-relaxed text-[#5a5750]">
                {l.adsDesc}
              </p>
              <ul className="flex flex-col gap-1.5 text-[11px] text-[#5a5750]">
                {l.adsFeatures.map((f) => (
                  <li key={f} className="flex gap-2"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#e4e2de] bg-white">
              <div className="flex items-center gap-2 bg-[#0a0a0a] px-4 py-3 text-[12px] font-semibold text-white">
                <span>📈</span> {l.weeklyReport}
              </div>
              <div className="flex flex-col gap-2 p-3.5">
                <div className="overflow-hidden rounded-lg border border-[#f0efed] bg-[#f8f8f7]">
                  {[
                    { v: "\u20AC2,147", k: l.revFromAds },
                    { v: "483", k: l.clicks, green: true },
                    { v: "\u20AC19", k: l.adSpend },
                  ].map((x, i) => (
                    <div key={x.k} className={`flex items-center justify-between px-3 py-2 ${i > 0 ? "border-t border-[#ebe9e6]" : ""}`}>
                      <span className="text-[11px] font-medium text-[#5a5750]">{x.k}</span>
                      <span className={`text-[14px] font-extrabold tabular-nums ${x.green ? "text-emerald-600" : "text-[#0a0a0a]"}`}>{x.v}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-[#f0efed] bg-[#f8f8f7] px-3 py-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e4e2de] text-sm">📍</div>
                  <div>
                    <h4 className="text-[11px] font-semibold">{l.hyperLocal}</h4>
                    <p className="text-[9px] text-[#9e9b95]">{l.hyperLocalDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PageFooter l={l} />
      </div>

      {/* ===== PAGE 3 ===== */}
      <div className="a4-page">
        <PageHeader pageNum={3} totalPages={TOTAL_PAGES} />
        <div className="flex-1 flex flex-col">
          <div className="grid grid-cols-2 gap-5 items-start mb-5">
            <div>
              <span className="mb-2 inline-block rounded-md border border-[#e4e2de] bg-[#f8f8f7] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#5a5750]">{l.websitesLabel}</span>
              <h3 className={`${dc} mb-2 text-[16px] font-semibold leading-tight tracking-tight`}>
                {l.websitesTitle1}{" "}
                <span className="rounded bg-[#0a0a0a] px-1 py-0.5 text-white text-[14px]">{l.websitesTitle2}</span>
              </h3>
              <p className="mb-2 text-[11px] leading-relaxed text-[#5a5750]">
                {l.websitesDesc}
              </p>
              <ul className="flex flex-col gap-1 text-[10px] text-[#5a5750]">
                {l.websitesFeatures.map((f) => (
                  <li key={f} className="flex gap-2"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e4e2de] bg-white p-2.5">
                <span className="text-lg">🍣</span>
                <div>
                  <h4 className="text-[11px] font-semibold">Soto Sushi</h4>
                  <p className="text-[9px] text-[#9e9b95]">{l.caseReservation}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-[#e4e2de] bg-white p-2.5">
                <span className="text-lg">🍽️</span>
                <div>
                  <h4 className="text-[11px] font-semibold">Restauracja Avangarda</h4>
                  <p className="text-[9px] text-[#9e9b95]">{l.caseAds}</p>
                </div>
              </div>
              <div className="rounded-lg bg-[#0a0a0a] p-3 text-white">
                <h4 className="mb-1.5 text-[11px] font-semibold">📊 {l.weeklyReports}</h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { v: "5,670", k: l.visitsWeek },
                    { v: "2,041", k: l.adClicks },
                    { v: "\u20AC434", k: l.perClicks },
                    { v: "40%", k: l.visitGrowth },
                  ].map((m) => (
                    <div key={m.k} className="rounded-md bg-white/10 px-2 py-1.5 text-center">
                      <p className="text-[13px] font-extrabold leading-none">{m.v}</p>
                      <p className="mt-0.5 text-[8px] text-white/50">{m.k}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#e4e2de] mb-4" />

          <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-2">{l.pricing}</p>
          <h2 className={`${dc} text-[17px] font-semibold tracking-tight mb-0.5`}>{l.pricingTitle}</h2>
          <p className="text-[10px] text-[#5a5750] mb-3">{l.pricingCommit}</p>

          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="flex flex-col rounded-lg border border-[#e4e2de] bg-white p-3">
              <div className="mb-1 flex items-center gap-1.5">
                <span className="text-[12px] font-bold">{l.proLite}</span>
                <span className="rounded-full border border-[#e4e2de] bg-[#f8f8f7] px-1.5 py-0.5 text-[8px] font-semibold text-[#5a5750]">{l.venue1}</span>
              </div>
              <p className="text-[9px] text-[#9e9b95] mb-1.5">{l.proLiteDesc}</p>
              <div className="text-red-500 line-through text-[10px]">&euro;115</div>
              <div className="text-[19px] font-extrabold tracking-tight leading-none">&euro;99 <span className="text-[9px] font-normal text-[#9e9b95]">{l.mo}</span></div>
              <ul className="mt-2 flex flex-col gap-0.5 text-[9px] text-[#5a5750]">
                {l.proLiteFeatures.map((f) => (
                  <li key={f} className="flex gap-1"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
                <li className="flex gap-1 text-red-500"><span className="font-bold">!</span>{l.proLiteLimit}</li>
              </ul>
            </div>
            <div className="flex flex-col rounded-lg border-2 border-[#0a0a0a] bg-white p-3">
              <div className="mb-1 flex items-center gap-1.5">
                <span className="text-[12px] font-bold">{l.proUnlimited}</span>
                <span className="rounded-full bg-[#0a0a0a] px-1.5 py-0.5 text-[8px] font-semibold text-white">{l.popular}</span>
              </div>
              <p className="text-[9px] text-[#9e9b95] mb-1.5">{l.proUnlimitedDesc}</p>
              <div className="text-red-500 line-through text-[10px]">&euro;210</div>
              <div className="text-[19px] font-extrabold tracking-tight leading-none">&euro;185 <span className="text-[9px] font-normal text-[#9e9b95]">{l.mo}</span></div>
              <ul className="mt-2 flex flex-col gap-0.5 text-[9px] text-[#5a5750]">
                {l.proUnlimitedFeatures.map((f) => (
                  <li key={f} className="flex gap-1"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-lg border border-[#e4e2de] bg-white p-3">
              <div className="mb-1 flex items-center gap-1.5">
                <span className="text-[12px] font-bold">{l.concierge}</span>
                <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[8px] font-semibold text-white">{l.premium}</span>
              </div>
              <p className="text-[9px] text-[#9e9b95] mb-1.5">{l.conciergeDesc}</p>
              <div className="text-red-500 line-through text-[10px]">&euro;420</div>
              <div className="text-[19px] font-extrabold tracking-tight leading-none">&euro;299 <span className="text-[9px] font-normal text-[#9e9b95]">{l.mo}</span></div>
              <ul className="mt-2 flex flex-col gap-0.5 text-[9px] text-[#5a5750]">
                {l.conciergeFeatures.map((f) => (
                  <li key={f} className="flex gap-1"><span className="font-bold text-[#0a0a0a]">&check;</span>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto rounded-xl border-2 border-[#0a0a0a] px-5 py-3.5 text-center">
            <h3 className={`${dc} text-[16px] font-semibold tracking-tight mb-1`}>{l.ctaTitle}</h3>
            <p className="text-[11px] text-[#5a5750]">
              {l.ctaDesc1} <span className="font-semibold text-[#0a0a0a]">mysite.ai</span> {l.ctaDesc2}
            </p>
            <p className="mt-1.5 text-[13px] font-semibold text-[#0a0a0a]">
              Tadeusz Skutkiewicz &middot; <a href="tel:+48884686786" className="underline decoration-[#e4e2de] underline-offset-2">+48 884 686 786</a>
            </p>
          </div>
        </div>
        <PageFooter l={l} />
      </div>
    </div>
  );
}
