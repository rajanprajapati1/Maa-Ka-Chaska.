import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "button button-primary",
      outline: "button button-outline",
      light: "button light",
      glass: "button glass",
      icon: "circle",
      plain: "",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Button({
  className,
  variant,
  render,
  nativeButton = !render,
  ...props
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant }), className)}
      render={render}
      nativeButton={nativeButton}
      {...props}
    />
  );
}
