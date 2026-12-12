import { useState } from "react";
import { validate } from "./validation";
import { FIELD, COMMENTS_MAX_LENGTH } from "./fields";

function toggleOption(selectedOptions, option) {
  return selectedOptions.includes(option)
    ? selectedOptions.filter((o) => o !== option)
    : [...selectedOptions, option];
}

// Holds the form's values and errors. A field is validated live only after
// it has been visited, which today means after the first submit.
export default function useForm(initialValues) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [visitedFields, setVisitedFields] = useState({});
  const [submitCount, setSubmitCount] = useState(0);

  const updateField = (field, value) => {
    setFormData((f) => ({ ...f, [field]: value }));
    if (visitedFields[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validate({ ...formData, [field]: value })[field],
      }));
    }
  };

  const handleChange = (field) => (e) =>
    updateField(
      field,
      field === FIELD.ACCEPTED ? e.target.checked : e.target.value
    );

  const handleMultipleChoice = (option, field = FIELD.INTERESTS) =>
    updateField(field, toggleOption(formData[field], option));

  const handleAdditionalCommentsChange = (e) =>
    updateField(
      FIELD.ADDITIONAL_COMMENTS,
      e.target.value.slice(0, COMMENTS_MAX_LENGTH)
    );

  const handleBlur = (field) => () => {
    setVisitedFields((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(formData)[field] }));
  };

  const handleSubmit = (onSuccess) => (e) => {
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
