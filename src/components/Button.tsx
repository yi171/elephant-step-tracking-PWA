type ButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const style =
    variant === "primary"
      ? "border-dark bg-dark text-bg"
      : "border-line-strong bg-bg text-dark";
  return (
    <button
      type={type}
      className={`flex h-12 w-full items-center justify-center rounded-xl border text-[15px] font-semibold ${style} ${className}`}
      {...props}
    />
  );
}
