import styles from "./Card.module.css";
import { getUploadUrl } from "../lib/apiClient";

interface CardProps {
  fullName: string;
  documentPhoto: string;
}

function Card({ fullName, documentPhoto }: CardProps) {
  return (
    <div className={styles.card}>
      <img
        className={styles.thumbnail}
        src={getUploadUrl(documentPhoto)}
        alt={fullName}
      />
      <span className={styles.title}>
        {fullName}
      </span>
    </div>
  );
}

export default Card;
