export default function DoctorCard({ initials, role, name, bio }) {
  return (
    <div className="card mb-5 grid items-center gap-6 bg-white p-6 sm:grid-cols-[180px_1fr]">
      <div className="grid aspect-square max-w-[140px] place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-4xl font-bold text-white sm:max-w-none">{initials}</div>
      <div>
        <small className="text-xs font-bold uppercase tracking-wide text-primary">{role}</small>
        <h3 className="mb-2 mt-1 text-2xl font-bold">{name}</h3>
        <p className="text-info">{bio}</p>
      </div>
    </div>
  );
}
