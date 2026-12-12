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

const INITIAL_VALUES = {
  email: "",
  password: "",
  accepted: false,
  interests: [],
  teamSize: "",
  additionalComments: "",
};

// One form, rendered with either the poor or the better version of each
// pattern. Both share the same state and validation, so the only difference
// a user meets is the markup of the patterns themselves.
export default function FormPage({ variant }) {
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
  } = useForm(INITIAL_VALUES);

  // The poor variant never attaches the refs, so focus stays where it was.
  useFocusFirstError(errors, fieldRefs, FIELD_ORDER, submitCount);

  // Props only the better patterns get: required markers and focus refs.
  const better = (field) =>
    isBetter ? { required: true, inputRef: fieldRefs[field] } : {};

  const commentsLength = formData.additionalComments?.length || 0;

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
              {...better(FIELD.EMAIL)}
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
              {...better(FIELD.PASSWORD)}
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
              {...better(FIELD.INTERESTS)}
            />

            <RadioGroup
              label="Team Size"
              name="teamSize"
              options={teamSizeOptions}
              selected={formData.teamSize}
              onChange={handleChange(FIELD.TEAM_SIZE)}
              error={errors.teamSize}
              {...better(FIELD.TEAM_SIZE)}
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
              inputRef={isBetter ? fieldRefs[FIELD.ADDITIONAL_COMMENTS] : undefined}
            />

            <TermsCheckbox
              accepted={formData.accepted}
              onChange={handleChange(FIELD.ACCEPTED)}
              error={errors.accepted}
              {...better(FIELD.ACCEPTED)}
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
