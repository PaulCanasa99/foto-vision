import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  href?: string;
  onClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  title?: string;
}

const Button = ({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  title,
}: ButtonProps) => {
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
    outline:
      "btn-outline border-2 border-gray-200 hover:border-accent-color text-gray-500 hover:text-accent-color bg-transparent",
  };

  const combinedClasses = `btn ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        <span className="flex items-center justify-center gap-2 w-full">
          {children}
        </span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      disabled={disabled}
      title={title}
    >
      <span className="flex items-center justify-center gap-2 w-full">
        {children}
      </span>
    </button>
  );
};

export default Button;
