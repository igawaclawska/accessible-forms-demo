export interface FormValues {
  email: string;
  password: string;
  accepted: boolean;
  interests: string[];
  teamSize: string;
  additionalComments: string;
}

export type FieldName = keyof FormValues;

export type FormErrors = Partial<Record<FieldName, string>>;

export interface Option {
  value: string;
  label: string;
}

export const FIELD = {
  EMAIL: "email",
  PASSWORD: "password",
  ACCEPTED: "accepted",
  INTERESTS: "interests",
  TEAM_SIZE: "teamSize",
  ADDITIONAL_COMMENTS: "additionalComments",
} as const satisfies Record<string, FieldName>;

export const COMMENTS_MAX_LENGTH = 100;

// The order fields appear in the form, used to find the first error.
export const FIELD_ORDER: FieldName[] = [
  FIELD.EMAIL,
  FIELD.PASSWORD,
  FIELD.INTERESTS,
  FIELD.TEAM_SIZE,
  FIELD.ADDITIONAL_COMMENTS,
  FIELD.ACCEPTED,
];

export const teamSizeOptions: Option[] = [
  { value: "1", label: "1 (Solo)" },
  { value: "2-5", label: "2-5" },
  { value: "6+", label: "6+" },
];

export const interestOptions: Option[] = [
  { value: "tech", label: "Technology" },
  { value: "design", label: "Design" },
  { value: "music", label: "Music" },
];
