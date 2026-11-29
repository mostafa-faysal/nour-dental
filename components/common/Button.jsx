import Link from "next/link";

const VARIANTS = { solid: "btn-primary", outline: "btn-outline btn-primary", coral: "btn-secondary" };

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const cls = `btn rounded-2xl px-7 text-base font-bold normal-case ${VARIANTS[variant]} ${className}`;
  if (href) return <Link href={href} className={cls} {...rest}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
