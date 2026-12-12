export const FIELD = {
  EMAIL: "email",
  PASSWORD: "password",
  ACCEPTED: "accepted",
  INTERESTS: "interests",
  TEAM_SIZE: "teamSize",
  ADDITIONAL_COMMENTS: "additionalComments",
};

export const COMMENTS_MAX_LENGTH = 100;

export const FIELD_ORDER = [
  FIELD.EMAIL,
  FIELD.PASSWORD,
  FIELD.INTERESTS,
  FIELD.TEAM_SIZE,
  FIELD.ADDITIONAL_COMMENTS,
  FIELD.ACCEPTED,
];
export const teamSizeOptions = [
  { value: "1", label: "1 (Solo)" },
  { value: "2-5", label: "2-5" },
  { value: "6+", label: "6+" },
];

export const interestOptions = [
  { value: "tech", label: "Technology" },
  { value: "design", label: "Design" },
  { value: "music", label: "Music" },
];

