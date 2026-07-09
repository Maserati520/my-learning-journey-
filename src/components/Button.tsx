import Link from "next/link";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
  className?: string;
};

const base = "inline-block px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer";

const variants = {
  primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]",
  secondary: "bg-[var(--secondary)] text-white hover:opacity-90",
  outline: "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white",
};

export default function Button({ href, onClick, variant = "primary", children, className = "" }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button onClick={onClick} className={cls}>{children}</button>;
}
