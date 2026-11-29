import PackageCard from "./PackageCard";
import { PACKAGES } from "@/lib/clinicData";

export default function Packages() {
  return <div className="grid gap-6 md:grid-cols-3">{PACKAGES.map((p) => <PackageCard key={p.name} pack={p} />)}</div>;
}
