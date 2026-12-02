"use client";

import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export function Marquee({ children, className, label = "logo marquee" }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn("marquee", className)} data-paused={paused}>
      <div className="marquee-window">
        <div className="marquee-track">{children}</div>
        <div className="marquee-track" aria-hidden="true">
          {children}
        </div>
      </div>
      <Button
        variant="icon"
        className="marquee-toggle"
        aria-label={`${paused ? "Play" : "Pause"} ${label}`}
        onClick={() => setPaused((current) => !current)}
      >
        <HugeiconsIcon
          icon={paused ? PlayIcon : PauseIcon}
          size={14}
          aria-hidden="true"
        />
      </Button>
    </div>
  );
}
