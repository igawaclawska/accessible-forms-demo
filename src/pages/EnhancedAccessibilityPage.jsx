import styles from "./FormAccessibilityPage.module.css";
import TextInputBetterA11y from "../components/accessible/TextInputBetterA11y";
import PasswordInputBetterA11y from "../components/accessible/PasswordInputBetterA11y";
import CheckboxGroupBetterA11y from "../components/accessible/CheckboxGroupBetterA11y";
import RadioGroupBetterA11y from "../components/accessible/RadioGroupBetterA11y";
import TextareaInputBetterA11y from "../components/accessible/TextareaInputBetterA11y";
import CheckboxWithLabelBetterA11y from "../components/accessible/CheckboxWithLabelBetterA11y";
import { teamSizeOptions, interestOptions } from "../constants/formOptions";
import {
  FIELD,
  FIELD_ORDER,
  COMMENTS_MAX_LENGTH,
} from "../constants/formFields";
import useForm from "../hooks/useForm";
import useFocusFirstErrorField from "../hooks/useFocusErrorField";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { createRef, useRef } from "react";

export default function FormAccessibilityPage() {
  const navigate = useNavigate();
  const fieldRefs = useRef({
    [FIELD.EMAIL]: createRef(),
    [FIELD.PASSWORD]: createRef(),
    [FIELD.INTERESTS]: interestOptions.map(() => createRef()),
    [FIELD.TEAM_SIZE]: teamSizeOptions.map(() => createRef()),
    [FIELD.ADDITIONAL_COMMENTS]: createRef(),
    [FIELD.ACCEPTED]: createRef(),
  }).current;
  const {
    formData,
    errors,
    submitCount,
    handleChange,
    handleMultipleChoice,
    handleAdditionalCommentsChange,
    handleSubmit,
  } = useForm({
    email: "",
    password: "",
    accepted: false,
    interests: [],
    teamSize: "",
    additionalComments: "",
  });

  useFocusFirstErrorField(errors, fieldRefs, FIELD_ORDER, submitCount);

  const handleFormSubmit = handleSubmit((data) => {
    if (
      Object.values(errors).every(
        (err) => !err || (Array.isArray(err) && err.length === 0)
      )
    ) {
      navigate("/success", { state: { formData: data } });
    }
  });

  return (
    <>
      <Header />
      <main className={styles.main}>
        <title>Better Accessibility</title>
        <h1>Form - better a11y</h1>
        <section>
          <form onSubmit={handleFormSubmit} noValidate className={styles.form}>
            <p>Fields marked with * are required.</p>

            <TextInputBetterA11y
              id="email"
              label="Email Address"
              name="email"
              type="email"
              autoComplete="email"
              required
              inputRef={fieldRefs[FIELD.EMAIL]}
              value={formData.email}
              onChange={handleChange(FIELD.EMAIL)}
              error={errors.email}
              helperText="Enter a valid email address (e.g., name@example.com)."
            />

            <PasswordInputBetterA11y
              id="password"
              label="Password"
              name="password"
              autoComplete="new-password"
              required
              inputRef={fieldRefs[FIELD.PASSWORD]}
              value={formData.password}
              onChange={handleChange(FIELD.PASSWORD)}
              error={errors.password}
              helperText="Must be at least 8 characters."
            />

            <CheckboxGroupBetterA11y
              label="Select your interests:"
              name="interests"
              options={interestOptions}
              selected={formData.interests}
              onChange={handleMultipleChoice}
              error={errors.interests}
              required
              inputRef={fieldRefs[FIELD.INTERESTS]}
            />

            <RadioGroupBetterA11y
              label="Team Size"
              name="teamSize"
              options={teamSizeOptions}
              selected={formData.teamSize}
              onChange={handleChange(FIELD.TEAM_SIZE)}
              error={errors.teamSize}
              required
              inputRef={fieldRefs[FIELD.TEAM_SIZE]}
            />

            <TextareaInputBetterA11y
              id="additionalComments"
              label="Additional Comments"
              name="additionalComments"
              value={formData.additionalComments}
              onChange={handleAdditionalCommentsChange}
              error={errors.additionalComments}
              helperText={`Optional. ${
                COMMENTS_MAX_LENGTH - (formData.additionalComments?.length || 0)
              } out of ${COMMENTS_MAX_LENGTH} characters left.`}
              maxLength={COMMENTS_MAX_LENGTH}
              inputRef={fieldRefs[FIELD.ADDITIONAL_COMMENTS]}
            />

            <CheckboxWithLabelBetterA11y
              accepted={formData.accepted}
              onChange={handleChange(FIELD.ACCEPTED)}
              error={errors.accepted}
              required
              inputRef={fieldRefs[FIELD.ACCEPTED]}
              id="terms"
              name="terms"
            />

            <button type="submit">Register</button>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}
