import Container from "./Container";

export default function Section({ children, tone = "plain", className = "" }) {
  const bg = tone === "tint" ? "bg-base-200" : tone === "dark" ? "bg-neutral text-neutral-content" : "";
  return <section className={`${bg} py-16 md:py-20`}><Container className={className}>{children}</Container></section>;
}
