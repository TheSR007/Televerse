import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 border-2 border-primary shadow-[0_0_20px_hsl(var(--cyber-yellow)/0.5)]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 border-2 border-destructive",
        outline: "border-2 border-secondary bg-background hover:bg-secondary/10 text-foreground shadow-[0_0_10px_hsl(var(--cyber-cyan)/0.3)]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-2 border-secondary shadow-[0_0_20px_hsl(var(--cyber-cyan)/0.5)]",
        ghost: "hover:bg-accent/10 hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        cyber: "bg-transparent text-secondary border-2 border-secondary hover:bg-secondary/20 shadow-[0_0_15px_hsl(var(--cyber-cyan)/0.4)] hover:shadow-[0_0_25px_hsl(var(--cyber-cyan)/0.6)] cyber-button",
        neon: "bg-primary text-primary-foreground border-2 border-primary hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--cyber-yellow)/0.5),0_0_40px_hsl(var(--cyber-yellow)/0.3)] hover:shadow-[0_0_30px_hsl(var(--cyber-yellow)/0.7),0_0_60px_hsl(var(--cyber-yellow)/0.5)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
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
