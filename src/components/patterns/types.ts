import type { ChangeEvent, FocusEventHandler, RefObject } from "react";
import type { ValueEvent } from "../../form/useForm";
import type { Option } from "../../form/fields";

// Poor and better versions of a pattern share one props interface, so the
// form page can render either. Poor versions simply ignore the props that
// make the better ones accessible, such as required and inputRef.

interface FieldBase {
  label: string;
  error?: string;
  required?: boolean;
  onBlur?: FocusEventHandler;
}

export interface TextInputProps extends FieldBase {
  id: string;
  name?: string;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (e: ValueEvent) => void;
  helperText?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
}

export type PasswordProps = Omit<TextInputProps, "type">;

export interface TextareaCounterProps extends FieldBase {
  id: string;
  name?: string;
  value: string;
  onChange: (e: ValueEvent) => void;
  helperText?: string;
  maxLength?: number;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

interface ChoiceGroupBase extends FieldBase {
  name?: string;
  options: Option[];
  inputRef?: RefObject<HTMLInputElement | null>[];
}

export interface CheckboxGroupProps extends ChoiceGroupBase {
  selected: string[];
  onChange: (option: string) => void;
}

export interface RadioGroupProps extends ChoiceGroupBase {
  selected: string;
  onChange: (e: ValueEvent) => void;
}

export interface TermsCheckboxProps {
  id?: string;
  name?: string;
  accepted: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: FocusEventHandler;
  error?: string;
  required?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
}
