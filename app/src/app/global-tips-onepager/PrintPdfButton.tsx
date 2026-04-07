"use client";

export function PrintPdfButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden shrink-0 rounded-lg border border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2 text-[12px] font-semibold text-white transition hover:bg-[#262626] active:scale-[0.98]"
    >
      Pobierz jako PDF
    </button>
  );
}
