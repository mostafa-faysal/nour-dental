export default function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1300px] px-[6vw] py-[5vw] ${className}`}>{children}</div>;
}
