import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[#232326] bg-[#18181A] px-2.5 py-0.5 text-xs font-medium text-[#D7D7D8]",
        className,
      )}
      {...props}
    />
  );
}
