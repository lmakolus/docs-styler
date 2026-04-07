import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TRIP - Prezentacja panelowa | INFOSTRATEG VIII / NCBR",
  description:
    "Turystyczny Radar Informacji i Prognoz - prezentacja na panel ekspertów NCBR",
};

export default function TripPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
