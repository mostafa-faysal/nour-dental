import Pill from "./Pill";

export default function PageIntro({ pill, title, children }) {
  return (
    <div className="mb-8">
      <Pill>{pill}</Pill>
      <h1 className="my-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-tight">{title}</h1>
      {children && <p className="max-w-[56ch] text-info">{children}</p>}
    </div>
  );
}
