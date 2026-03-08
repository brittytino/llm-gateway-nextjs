import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-[#1C1C1E] bg-[#0F0F10] px-3 py-2 text-sm text-[#EAEAEA] placeholder:text-[#7F7F82] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
