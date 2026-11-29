"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/common/Button";

const LINKS = [["Home", "/"], ["Treatments", "/services"], ["Our doctors", "/doctors"], ["Contact", "/book"]];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="flex items-center gap-1.5">
      {LINKS.map(([label, href]) => (
        <Link key={href} href={href} className={`hidden rounded-full px-4 py-2 text-[.95rem] hover:bg-base-200 hover:text-base-content md:block ${path === href ? "bg-base-200 text-base-content" : "text-info"}`}>{label}</Link>
      ))}
      <Button href="/book" variant="coral" className="btn-sm ml-2">Book a visit</Button>
    </nav>
  );
}
