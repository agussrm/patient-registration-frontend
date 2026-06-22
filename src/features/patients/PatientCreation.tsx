import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreatePatient } from "./hooks";
import type { CreatePatientInput } from "./types";
import Form from "../../components/Form";
import SubmissionModal, {
  type SubmissionState,
} from "../../components/SubmissionModal";
import styles from "./PatientCreation.module.css";

function PatientCreation() {
  const { mutate, isPending } = useCreatePatient();
  const [submissionState, setSubmissionState] =
    useState<SubmissionState | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = (data: CreatePatientInput) => {
    setSubmissionState("pending");
    setSubmissionError(null);
    mutate(data, {
      onSuccess: () => setSubmissionState("success"),
      onError: (err) => {
        setSubmissionError(err.message);
        setSubmissionState("error");
      },
    });
  };

  const handleModalClose = () => {
    const wasSuccess = submissionState === "success";
    setSubmissionState(null);
    if (wasSuccess) navigate("/");
  };

  return (
    <div className={styles.formWrapper}>
      <h2>Add new patient</h2>

      <Form onSubmit={handleSubmit} isPending={isPending} />

      {submissionState && (
        <SubmissionModal
          state={submissionState}
          errorMessage={submissionError}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}

export default PatientCreation;
