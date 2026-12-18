import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-white text-zinc-950 font-semibold shadow-sm hover:bg-zinc-200 hover:-translate-y-0.5",
        destructive:
          "shadow-sm bg-red-900 text-zinc-50 hover:bg-red-900/90",
        outline:
          "border border-white/15 bg-white/5 text-zinc-100 backdrop-blur-sm hover:border-sky-400/50 hover:bg-white/10 hover:-translate-y-0.5",
        secondary:
          "border border-white/10 bg-zinc-900/80 text-zinc-200 hover:border-white/25 hover:bg-zinc-800 hover:-translate-y-0.5",
        ghost: "hover:bg-white/10 hover:text-white text-zinc-300",
        link: "underline-offset-4 hover:underline text-sky-400",
        primary:
          "bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow-lg shadow-sky-500/20 hover:from-sky-400 hover:to-blue-500 hover:shadow-sky-500/35 hover:-translate-y-0.5",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-lg px-3.5 text-xs",
        lg: "h-11 rounded-xl px-7 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
