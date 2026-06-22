import { useState } from "react";
import Card from "./Card";
import CardDetails from "./CardDetails";
import angleDown from "../assets/angle-small-down.svg";

import styles from "./ExpandableCard.module.css";
import type { Patient } from "../features/patients/types";

interface ExpandableCardProps {
  patient: Patient;
}

export const ExpandableCard = ({ patient }: ExpandableCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { fullName, documentPhoto } = patient;

  const formatExtraProps = () => {
    return Object.entries(patient)
      .filter(([key]) => key !== "fullName" && key !== "documentPhoto")
      .map(([key, value]) => {
        return { key, value: String(value) };
      });
  };

  return (
    <div className={styles.cardWrapper}>
      <div className={styles.header} onClick={() => setIsExpanded(!isExpanded)}>
        <Card fullName={fullName} documentPhoto={documentPhoto} />
        <img
          src={angleDown}
          alt="toggle details"
          className={`${styles.icon} ${isExpanded ? styles.expanded : ""}`}
        />
      </div>
      {isExpanded && <CardDetails items={formatExtraProps()}></CardDetails>}
    </div>
  );
};
