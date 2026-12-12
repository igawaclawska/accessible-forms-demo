import { describe, expect, it } from "vitest";
import { validate } from "./validation";
import type { FormValues } from "./fields";

const valid: FormValues = {
  email: "name@example.com",
  password: "12345678",
  accepted: true,
  interests: ["tech"],
  teamSize: "2-5",
  additionalComments: "",
};

describe("validate", () => {
  it("accepts a complete form", () => {
    expect(validate(valid)).toEqual({});
  });

  it("flags every required field on an empty form, but not the optional comments", () => {
    const errors = validate({
      email: "",
      password: "",
      accepted: false,
      interests: [],
      teamSize: "",
      additionalComments: "",
    });
    expect(Object.keys(errors).sort()).toEqual(
      ["accepted", "email", "interests", "password", "teamSize"].sort()
    );
  });

  it("rejects an email without a domain ending", () => {
    expect(validate({ ...valid, email: "name@example" }).email).toBeDefined();
  });

  it("needs a password of at least 8 characters", () => {
    expect(validate({ ...valid, password: "1234567" }).password).toBeDefined();
    expect(validate({ ...valid, password: "12345678" }).password).toBeUndefined();
  });

  it("allows 100 characters of comments, but not 101", () => {
    const at = (n: number) => validate({ ...valid, additionalComments: "a".repeat(n) });
    expect(at(100).additionalComments).toBeUndefined();
    expect(at(101).additionalComments).toBeDefined();
  });
});
