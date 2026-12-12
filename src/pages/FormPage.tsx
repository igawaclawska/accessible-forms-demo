import { createRef, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./FormPage.module.css";
import Header from "../app/Header";
import Footer from "../app/Footer";
import TextInputBetter from "../components/patterns/text-input/Better";
import TextInputPoor from "../components/patterns/text-input/Poor";
import PasswordBetter from "../components/patterns/password/Better";
import PasswordPoor from "../components/patterns/password/Poor";
import CheckboxGroupBetter from "../components/patterns/checkbox-group/Better";
import CheckboxGroupPoor from "../components/patterns/checkbox-group/Poor";
import RadioGroupBetter from "../components/patterns/radio-group/Better";
import RadioGroupPoor from "../components/patterns/radio-group/Poor";
import TextareaCounterBetter from "../components/patterns/textarea-counter/Better";
import TextareaCounterPoor from "../components/patterns/textarea-counter/Poor";
import TermsCheckboxBetter from "../components/patterns/terms-checkbox/Better";
import TermsCheckboxPoor from "../components/patterns/terms-checkbox/Poor";
import useForm from "../form/useForm";
import useFocusFirstError from "../form/useFocusFirstError";
import {
  FIELD,
  FIELD_ORDER,
  COMMENTS_MAX_LENGTH,
  interestOptions,
  teamSizeOptions,
  type FormValues,
} from "../form/fields";

const VARIANTS = {
  better: {
    title: "Better Accessibility",
    heading: "Form - better a11y",
    TextInput: TextInputBetter,
    Password: PasswordBetter,
    CheckboxGroup: CheckboxGroupBetter,
    RadioGroup: RadioGroupBetter,
    TextareaCounter: TextareaCounterBetter,
    TermsCheckbox: TermsCheckboxBetter,
  },
  poor: {
    title: "Poor Accessibility",
    heading: "Form - poor a11y",
    TextInput: TextInputPoor,
    Password: PasswordPoor,
    CheckboxGroup: CheckboxGroupPoor,
    RadioGroup: RadioGroupPoor,
    TextareaCounter: TextareaCounterPoor,
    TermsCheckbox: TermsCheckboxPoor,
  },
};

const INITIAL_VALUES: FormValues = {
  email: "",
  password: "",
  accepted: false,
  interests: [],
  teamSize: "",
  additionalComments: "",
};

export type Variant = keyof typeof VARIANTS;

// One form, rendered with either the poor or the better version of each
// pattern. Both share the same state and validation, so the only difference
// a user meets is the markup of the patterns themselves.
export default function FormPage({ variant }: { variant: Variant }) {
  const isBetter = variant === "better";
  const {
    title,
    heading,
    TextInput,
    Password,
    CheckboxGroup,
    RadioGroup,
    TextareaCounter,
    TermsCheckbox,
  } = VARIANTS[variant];

  const navigate = useNavigate();
  const fieldRefs = useRef({
    [FIELD.EMAIL]: createRef<HTMLInputElement>(),
    [FIELD.PASSWORD]: createRef<HTMLInputElement>(),
    [FIELD.INTERESTS]: interestOptions.map(() => createRef<HTMLInputElement>()),
    [FIELD.TEAM_SIZE]: teamSizeOptions.map(() => createRef<HTMLInputElement>()),
    [FIELD.ADDITIONAL_COMMENTS]: createRef<HTMLTextAreaElement>(),
    [FIELD.ACCEPTED]: createRef<HTMLInputElement>(),
  }).current;
  const {
    formData,
    errors,
    submitCount,
    handleChange,
    handleMultipleChoice,
    handleAdditionalCommentsChange,
    handleSubmit,
  } = useForm(INITIAL_VALUES);

  // The poor variant never attaches the refs, so focus stays where it was.
  useFocusFirstError(errors, fieldRefs, FIELD_ORDER, submitCount);

  // Only the better patterns get required markers and focus refs.
  const required = isBetter || undefined;
  const betterOnly = <T,>(fieldRef: T) => (isBetter ? fieldRef : undefined);

  const commentsLength = formData.additionalComments.length;

  return (
    <>
      <Header />
      <main className={styles.main}>
        <title>{title}</title>
        <h1>{heading}</h1>
        <section>
          <form
            autoComplete={isBetter ? undefined : "off"}
            onSubmit={handleSubmit((data) =>
              navigate("/success", { state: { formData: data } })
            )}
            noValidate
            className={styles.form}
          >
            {isBetter && <p>Fields marked with * are required.</p>}

            <TextInput
              id="email"
              label="Email Address"
              name="email"
              type="email"
              autoComplete={isBetter ? "email" : undefined}
              required={required}
              inputRef={betterOnly(fieldRefs[FIELD.EMAIL])}
              value={formData.email}
              onChange={handleChange(FIELD.EMAIL)}
              error={errors.email}
              helperText="Enter a valid email address (e.g., name@example.com)."
            />

            <Password
              id="password"
              label="Password"
              name="password"
              autoComplete={isBetter ? "new-password" : undefined}
              required={required}
              inputRef={betterOnly(fieldRefs[FIELD.PASSWORD])}
              value={formData.password}
              onChange={handleChange(FIELD.PASSWORD)}
              error={errors.password}
              helperText="Must be at least 8 characters."
            />

            <CheckboxGroup
              label="Select your interests:"
              name="interests"
              options={interestOptions}
              selected={formData.interests}
              onChange={handleMultipleChoice}
              error={errors.interests}
              required={required}
              inputRef={betterOnly(fieldRefs[FIELD.INTERESTS])}
            />

            <RadioGroup
              label="Team Size"
              name="teamSize"
              options={teamSizeOptions}
              selected={formData.teamSize}
              onChange={handleChange(FIELD.TEAM_SIZE)}
              error={errors.teamSize}
              required={required}
              inputRef={betterOnly(fieldRefs[FIELD.TEAM_SIZE])}
            />

            <TextareaCounter
              id="additionalComments"
              label="Additional Comments"
              name="additionalComments"
              value={formData.additionalComments}
              onChange={handleAdditionalCommentsChange}
              error={errors.additionalComments}
              helperText={
                isBetter
                  ? `Optional. ${
                      COMMENTS_MAX_LENGTH - commentsLength
                    } out of ${COMMENTS_MAX_LENGTH} characters left.`
                  : `Optional. Max ${COMMENTS_MAX_LENGTH} characters.`
              }
              maxLength={COMMENTS_MAX_LENGTH}
              inputRef={betterOnly(fieldRefs[FIELD.ADDITIONAL_COMMENTS])}
            />

            <TermsCheckbox
              accepted={formData.accepted}
              onChange={handleChange(FIELD.ACCEPTED)}
              error={errors.accepted}
              required={required}
              inputRef={betterOnly(fieldRefs[FIELD.ACCEPTED])}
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
