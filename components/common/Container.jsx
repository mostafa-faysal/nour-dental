export default function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1250px] px-[6vw] ${className}`}>{children}</div>;
}
