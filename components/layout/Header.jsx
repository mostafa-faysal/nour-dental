import Logo from "./Logo";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e6dfd2] bg-base-100 px-[6vw] py-4">
      <Logo /><NavLinks />
    </header>
  );
}
