export default function SlotButton({ time, available, selected, onPick }) {
  return (
    <button type="button" disabled={!available} onClick={() => onPick(time)}
      className={`btn btn-sm h-11 rounded-xl ${selected ? "btn-primary" : "btn-outline border-base-300 bg-white text-base-content hover:border-primary hover:bg-white"} disabled:line-through`}>
      {time}
    </button>
  );
}
