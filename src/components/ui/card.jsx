"use client";

import { useRender } from "@base-ui/react/use-render";

export function Card({ render, ...props }) {
  return useRender({
    defaultTagName: "div",
    render,
    props: { "data-slot": "card", ...props },
  });
}

export function CardContent(props) {
  return <div data-slot="card-content" {...props} />;
}
