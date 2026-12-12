import { useState, type FormEvent } from "react";
import { validate } from "./validation";
import {
  FIELD,
  COMMENTS_MAX_LENGTH,
  type FieldName,
  type FormErrors,
  type FormValues,
} from "./fields";

// The part of a change event the form reads. Real input events match it,
// and so does the plain object the poor radio group sends from a click.
export interface ValueEvent {
  target: { value: string; checked?: boolean; name?: string };
}

type SingleValueField = Exclude<FieldName, "interests">;

function toggleOption(selectedOptions: string[], option: string) {
  return selectedOptions.includes(option)
    ? selectedOptions.filter((o) => o !== option)
    : [...selectedOptions, option];
}

// Holds the form's values and errors. A field is validated live only after
// it has been visited, which today means after the first submit.
export default function useForm(initialValues: FormValues) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [visitedFields, setVisitedFields] = useState<
    Partial<Record<FieldName, boolean>>
  >({});
  const [submitCount, setSubmitCount] = useState(0);

  const updateField = <K extends FieldName>(field: K, value: FormValues[K]) => {
    setFormData((f) => ({ ...f, [field]: value }));
    if (visitedFields[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validate({ ...formData, [field]: value })[field],
      }));
    }
  };

  const handleChange = (field: SingleValueField) => (e: ValueEvent) => {
    if (field === FIELD.ACCEPTED) {
      updateField(field, Boolean(e.target.checked));
    } else {
      updateField(field, e.target.value);
    }
  };

  const handleMultipleChoice = (option: string) =>
    updateField(FIELD.INTERESTS, toggleOption(formData.interests, option));

  const handleAdditionalCommentsChange = (e: ValueEvent) =>
    updateField(
      FIELD.ADDITIONAL_COMMENTS,
      e.target.value.slice(0, COMMENTS_MAX_LENGTH)
    );

  const handleBlur = (field: FieldName) => () => {
    setVisitedFields((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(formData)[field] }));
  };

  const handleSubmit =
    (onSuccess: (data: FormValues) => void) => (e: FormEvent) => {
      e.preventDefault();
      const validationErrors = validate(formData);
      setErrors(validationErrors);
      setSubmitCount((count) => count + 1);
      setVisitedFields(
        Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {})
      );
      if (Object.keys(validationErrors).length === 0) {
        onSuccess(formData);
      }
    };

  return {
    formData,
    errors,
    submitCount,
    handleChange,
    handleMultipleChoice,
    handleAdditionalCommentsChange,
    handleBlur,
    handleSubmit,
  };
}
