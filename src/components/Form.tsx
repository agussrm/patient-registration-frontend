import { useState, type SubmitEvent } from "react";
import CustomInput from "./CustomInput";
import Button from "./Button";
import type { CreatePatientInput } from "../features/patients/types";
import { patientLabels } from "../features/patients/constants";
import { validateFields, type FieldErrors } from "./Form.validation";
import formStyles from "./Form.module.css";

interface FormProps {
  onSubmit: (data: CreatePatientInput) => void;
  isPending: boolean;
}

const Form = ({ onSubmit, isPending }: FormProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [documentPhoto, setDocumentPhoto] = useState<File | null>(null);
  const [countryCode, setCountryCode] = useState("+598");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateFields({
      fullName,
      email,
      countryCode,
      phoneNumber,
      documentPhoto,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0 || !documentPhoto) return;

    const fullPhoneNumber = `${countryCode.replace("+", "")}${phoneNumber}`;
    onSubmit({ fullName, email, phoneNumber: fullPhoneNumber, documentPhoto });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <CustomInput
        type="text"
        label={patientLabels.fullName}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
      />
      <div className={formStyles.phoneRow}>
        <CustomInput
          type="text"
          label="Country code"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          error={errors.countryCode}
          placeholder="+598"
          wrapperClassName={formStyles.countryCode}
          labelClassName={formStyles.countryCodeLabel}
        />
        <CustomInput
          type="tel"
          label={patientLabels.phoneNumber}
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          error={errors.phoneNumber}
          wrapperClassName={formStyles.phoneNumber}
        />
      </div>
      <CustomInput
        type="email"
        label={patientLabels.email}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <CustomInput
        type="file"
        label={patientLabels.documentPhoto}
        onChange={(e) => setDocumentPhoto(e.target.files?.[0] ?? null)}
        accept="image/jpeg, image/jpg"
        error={errors.documentPhoto}
      />
      <Button disabled={isPending}>Submit info</Button>
    </form>
  );
};

export default Form;