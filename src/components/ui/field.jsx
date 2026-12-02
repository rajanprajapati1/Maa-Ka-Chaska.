"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";

export function Field(props) {
  return <FieldPrimitive.Root data-slot="field" {...props} />;
}

export function FieldLabel(props) {
  return <FieldPrimitive.Label data-slot="field-label" {...props} />;
}
