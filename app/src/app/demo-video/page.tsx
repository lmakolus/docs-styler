export default function DemoVideoPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-[960px]">
        <div className="mb-6 text-center">
          <h1 className="text-[22px] font-bold text-white mb-1">mysite.ai - Demo</h1>
          <p className="text-[13px] text-zinc-500">Screen recording - prezentacja platformy</p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-black shadow-2xl">
          <video
            src="/demo-video.mov"
            controls
            autoPlay
            playsInline
            className="w-full aspect-video"
          />
        </div>
        <p className="text-[11px] text-zinc-600 mt-6 text-center">mysite.ai &copy; 2026 - materia&#322; poufny</p>
      </div>
    </div>
  );
}
