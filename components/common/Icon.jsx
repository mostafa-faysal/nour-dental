const PATHS = {
  star: <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  braces: <><rect x="3" y="8" width="18" height="8" rx="3" /><path d="M8 8v8M12 8v8M16 8v8" /></>,
  implant: <path d="M9 3h6v5H9zM10 8v10l2 3 2-3V8" />,
  kid: <><circle cx="12" cy="8" r="4" /><path d="M5 21c0-4 3-7 7-7s7 3 7 7" /></>,
  root: <path d="M6 4h12v6c0 5-2 10-3 10s-1-4-3-4-2 4-3 4-3-5-3-10z" />,
};

export default function Icon({ name }) {
  return (
    <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-base-200">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-primary stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">{PATHS[name]}</svg>
    </div>
  );
}
