import { describe, it, expect } from "vitest";
import { validateFields, type FieldValues } from "./Form.validation";

const validValues: FieldValues = {
  fullName: "Ada Lovelace",
  email: "ada.lovelace@gmail.com",
  countryCode: "+598",
  phoneNumber: "99123456",
  documentPhoto: new File(["content"], "photo.jpg", { type: "image/jpeg" }),
};

describe("validateFields", () => {
  it("returns no errors for fully valid values", () => {
    expect(validateFields(validValues)).toEqual({});
  });

  describe("fullName", () => {
    it("requires a value", () => {
      const errors = validateFields({ ...validValues, fullName: "" });
      expect(errors.fullName).toBe("Full name is required");
    });

    it("rejects digits", () => {
      const errors = validateFields({ ...validValues, fullName: "Ada123" });
      expect(errors.fullName).toBe("Letters only, no numbers or symbols");
    });

    it("allows accented letters, spaces, hyphens and apostrophes", () => {
      const errors = validateFields({ ...validValues, fullName: "María José O'Neill-García" });
      expect(errors.fullName).toBeUndefined();
    });
  });

  describe("email", () => {
    it("requires a value", () => {
      const errors = validateFields({ ...validValues, email: "" });
      expect(errors.email).toBe("Email is required");
    });

    it("rejects a malformed email", () => {
      const errors = validateFields({ ...validValues, email: "not-an-email" });
      expect(errors.email).toBe("Enter a valid email address");
    });

    it("rejects a well-formed email that isn't gmail", () => {
      const errors = validateFields({ ...validValues, email: "ada@yahoo.com" });
      expect(errors.email).toBe("Email should be a gmail email");
    });
  });

  describe("countryCode", () => {
    it("requires a value", () => {
      const errors = validateFields({ ...validValues, countryCode: "" });
      expect(errors.countryCode).toBe("Country code is required");
    });

    it("rejects a code without a leading +", () => {
      const errors = validateFields({ ...validValues, countryCode: "598" });
      expect(errors.countryCode).toBe("Use the format +XXX");
    });
  });

  describe("phoneNumber", () => {
    it("requires a value", () => {
      const errors = validateFields({ ...validValues, phoneNumber: "" });
      expect(errors.phoneNumber).toBe("Phone number is required");
    });

    it("rejects non-digit characters", () => {
      const errors = validateFields({ ...validValues, phoneNumber: "123-456" });
      expect(errors.phoneNumber).toBe("Digits only, no spaces or symbols");
    });
  });

  describe("documentPhoto", () => {
    it("requires a file", () => {
      const errors = validateFields({ ...validValues, documentPhoto: null });
      expect(errors.documentPhoto).toBe("Document photo is required");
    });
  });
});
