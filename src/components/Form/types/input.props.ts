import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormValues } from "./form.schema";

export type InputProps = {
  name: keyof FormValues;
  placeholder: string;
  register: UseFormRegister<FormValues>;
  type?: string;
  error?: FieldError;
};
