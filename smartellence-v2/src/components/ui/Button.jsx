export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-cyan-500 hover:bg-cyan-600 text-white",

    secondary:
      "border border-slate-600 hover:border-cyan-500 text-white bg-transparent",
  };

  return (
    <button
      className={`rounded-xl px-6 py-3 font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}