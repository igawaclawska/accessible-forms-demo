import { COMMENTS_MAX_LENGTH, type FormErrors, type FormValues } from "./fields";

export const validate = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};
  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Oops! That doesn’t look like a valid email. Try again.";
  }
  if (!values.password) {
    errors.password = "Password is required";
  } else {
    const pwd = values.password;
    const hasMinLen = pwd.length >= 8;
    if (!hasMinLen) {
      errors.password = "Please use a valid password format.";
    }
  }
  if (!values.accepted) {
    errors.accepted = "You must accept the terms";
  }
  if (!values.interests || values.interests.length === 0) {
    errors.interests = "Please select at least one interest";
  }
  if (!values.teamSize) {
    errors.teamSize = "Please select a team size";
  }
  if (
    values.additionalComments &&
    values.additionalComments.length > COMMENTS_MAX_LENGTH
  ) {
    errors.additionalComments = `Additional comments must be ${COMMENTS_MAX_LENGTH} characters or less`;
  }
  return errors;
};
