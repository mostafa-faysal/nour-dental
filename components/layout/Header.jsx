import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileLinks from "./MobileLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[#e6dfd2] bg-base-100">
      <div className="flex items-center justify-between px-[5vw] py-2.5 md:px-[6vw] md:py-4"><Logo /><NavLinks /></div>
      <MobileLinks />
    </header>
  );
}
