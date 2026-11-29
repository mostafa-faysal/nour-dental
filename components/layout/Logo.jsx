import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-xl font-bold">
      <svg viewBox="0 0 100 110" aria-hidden="true" className="w-8"><path d="M50 10C36 0 12 4 12 30c0 20 10 26 12 46 2 18 8 30 14 30s6-20 12-20 6 20 12 20 12-12 14-30c2-20 12-26 12-46C88 4 64 0 50 10z" fill="#fff" stroke="#0f8b8d" strokeWidth="5" strokeLinejoin="round" /></svg>
      <span>Nour Dental<small className="-mt-1 hidden text-[.68rem] sm:block font-normal tracking-[.08em] text-info">FAMILY &amp; COSMETIC DENTISTRY</small></span>
    </Link>
  );
}
