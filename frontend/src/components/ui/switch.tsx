import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-transparent data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#274470] data-[state=checked]:to-[#1A2E4C] data-[state=checked]:shadow-[0_0_12px_-2px_rgba(26,46,76,0.38)] dark:data-[state=checked]:from-[#F4D27C] dark:data-[state=checked]:to-[#C99129] dark:data-[state=checked]:shadow-[0_0_14px_-2px_rgba(227,176,75,0.58),inset_0_1px_0_rgba(255,250,232,0.40)] data-[state=unchecked]:border-black/15 data-[state=unchecked]:bg-black/10 dark:data-[state=unchecked]:border-white/[0.14] dark:data-[state=unchecked]:bg-white/[0.09]",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-3.5 w-3.5 rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.40)] ring-0 transition-transform data-[state=checked]:translate-x-[18px] data-[state=checked]:bg-white dark:data-[state=checked]:bg-[#141005] data-[state=unchecked]:translate-x-[2px] data-[state=unchecked]:bg-white dark:data-[state=unchecked]:bg-[#C6D1E2]",
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
