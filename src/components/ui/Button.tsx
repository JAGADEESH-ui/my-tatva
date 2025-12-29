import { ButtonHTMLAttributes, FC, ReactNode } from "react";
import clsx from "clsx";

type ButtonVariant = "filled" | "outlined";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    children: ReactNode;
    icon?: ReactNode;
}

export const Button: FC<ButtonProps> = ({
    variant = "filled",
    children,
    icon,
    className,
    ...props
}) => {
    return (
        <button
            {...props}
            className={clsx(
                "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                variant === "filled" &&
                "bg-black text-white hover:bg-gray-800 focus-visible:outline-black",
                variant === "outlined" &&
                "border border-black text-black bg-transparent hover:bg-black hover:text-white focus-visible:outline-black",
                className
            )}
        >
            {icon && <span className="h-5 w-5">{icon}</span>}
            {children}
        </button>
    );
};
