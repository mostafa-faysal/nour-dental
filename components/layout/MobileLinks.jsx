import Link from "next/link";

const L = [["Treatments", "/treatments"], ["Team", "/team"], ["Pricing", "/pricing"], ["Reviews", "/reviews"], ["FAQ", "/faq"], ["Contact", "/contact"]];

export default function MobileLinks() {
  return <div className="flex gap-5 overflow-x-auto border-t border-[#e6dfd2] px-[5vw] py-2 text-sm text-info lg:hidden">{L.map(([l, h]) => <Link key={h} href={h} className="whitespace-nowrap">{l}</Link>)}</div>;
}
