"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

export function Progress({ value, ...props }) {
  return (
    <ProgressPrimitive.Root data-slot="progress" value={value} {...props}>
      <ProgressPrimitive.Track data-slot="progress-track">
        <ProgressPrimitive.Indicator data-slot="progress-indicator" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}
