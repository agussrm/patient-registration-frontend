import styles from "./CardDetails.module.css";
import { patientLabels } from "../features/patients/constants";

interface DetailItem {
  key: string;
  value: string;
}

interface CardDetailsProps {
  items: DetailItem[];
}

const CardDetails = ({ items }: CardDetailsProps) => {
  return (
    <div className={styles.details}>
      {items.map((item) => (
        <div key={patientLabels[item.key]} className={styles.row}>
          <span className={styles.label}>{patientLabels[item.key]}</span>
          <span className={styles.value}>{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default CardDetails;
