export default function SelectInput({ children, ...props }) {
  return <select {...props} className="select select-bordered w-full bg-base-100 font-normal focus:border-primary focus:outline-0">{children}</select>;
}
