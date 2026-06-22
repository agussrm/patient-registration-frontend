export type FieldValues = {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  documentPhoto: File | null;
};

export type FieldErrors = Partial<Record<keyof FieldValues, string>>;

export function validateFields(values: FieldValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (!/^[\p{L}\s'-]+$/u.test(values.fullName)) {
    errors.fullName = "Letters only, no numbers or symbols";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  } else {
    if (!values.email.includes("@gmail.com")) {
      errors.email = "Email should be a gmail email";
    }
  }

  if (!values.countryCode.trim()) {
    errors.countryCode = "Country code is required";
  } else if (!/^\+\d{1,4}$/.test(values.countryCode)) {
    errors.countryCode = "Use the format +XXX";
  }

  if (!values.phoneNumber.trim()) {
    errors.phoneNumber = "Phone number is required";
  } else if (!/^\d+$/.test(values.phoneNumber)) {
    errors.phoneNumber = "Digits only, no spaces or symbols";
  }

  if (!values.documentPhoto)
    errors.documentPhoto = "Document photo is required";

  return errors;
}
