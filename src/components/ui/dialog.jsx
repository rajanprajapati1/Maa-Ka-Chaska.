"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

export function Dialog(props) {
  return <DialogPrimitive.Root {...props} />;
}

export function DialogClose(props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogContent(props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialog-overlay" />
      <DialogPrimitive.Popup data-slot="dialog-content" {...props} />
    </DialogPrimitive.Portal>
  );
}

export function DialogTitle(props) {
  return <DialogPrimitive.Title data-slot="dialog-title" {...props} />;
}
