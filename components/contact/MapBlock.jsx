// Stylised map placeholder (no third-party map script on a demo).
export default function MapBlock() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-base-300 bg-base-200">
      <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(#d8e5e3 1px,transparent 1px),linear-gradient(90deg,#d8e5e3 1px,transparent 1px)", backgroundSize: "44px 44px" }} />
      <div className="absolute left-[-5%] top-[58%] h-3 w-[110%] -rotate-6 bg-white" />
      <div className="absolute left-[38%] top-[-5%] h-[110%] w-3 rotate-12 bg-white" />
      <div className="absolute left-[44%] top-[38%] flex flex-col items-center">
        <span className="size-6 rounded-full border-4 border-white bg-secondary shadow" />
        <span className="mt-2 rounded-full bg-white px-3 py-1 text-xs font-bold">Nour Dental</span>
      </div>
    </div>
  );
}
