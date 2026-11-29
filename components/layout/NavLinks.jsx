"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/common/Button";

const LINKS = [["Treatments", "/treatments"], ["Our team", "/team"], ["Pricing", "/pricing"], ["Reviews", "/reviews"], ["FAQ", "/faq"], ["Contact", "/contact"]];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="flex items-center gap-1">
      {LINKS.map(([label, href]) => (
        <Link key={href} href={href} className={`hidden rounded-full px-3.5 py-2 text-[.93rem] hover:bg-base-200 hover:text-base-content lg:block ${path.startsWith(href) ? "bg-base-200 text-base-content" : "text-info"}`}>{label}</Link>
      ))}
      <Button href="/book" variant="coral" className="btn-sm ml-2 px-4 text-sm md:px-7">Book a visit</Button>
    </nav>
  );
}
