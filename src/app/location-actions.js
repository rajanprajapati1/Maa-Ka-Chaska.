"use client";

import { Link01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ShareLocation() {
  const [message, setMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied");
    } catch {
      setMessage("Copy the link from your address bar.");
    }
  }

  return (
    <div className="share">
      <Button variant="icon" onClick={copyLink} aria-label="Copy location link">
        <HugeiconsIcon icon={Link01Icon} size={20} aria-hidden="true" />
      </Button>
      {message && <output>{message}</output>}
    </div>
  );
}
