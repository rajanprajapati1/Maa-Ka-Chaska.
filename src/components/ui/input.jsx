import { Input as InputPrimitive } from "@base-ui/react/input";

export function Input({ type = "text", ...props }) {
  return <InputPrimitive data-slot="input" type={type} {...props} />;
}
