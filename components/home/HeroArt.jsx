import FloatingStat from "./FloatingStat";

export default function HeroArt() {
  return (
    <div className="relative mx-auto grid aspect-[1/1.05] w-full max-w-md place-items-center rounded-[38%_62%_55%_45%/50%_40%_60%_50%] bg-base-200">
      <svg viewBox="0 0 100 110" aria-hidden="true" className="w-[46%]"><path d="M50 10C36 0 12 4 12 30c0 20 10 26 12 46 2 18 8 30 14 30s6-20 12-20 6 20 12 20 12-12 14-30c2-20 12-26 12-46C88 4 64 0 50 10z" fill="#fff" stroke="#0f8b8d" strokeWidth="5" strokeLinejoin="round" /></svg>
      <FloatingStat className="-left-[4%] bottom-[14%]" value="4.9 / 5" label="from 1,200 reviews" />
      <FloatingStat className="-right-[2%] top-[10%]" value="15 min" label="average wait" />
    </div>
  );
}
