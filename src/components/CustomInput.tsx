import type { InputHTMLAttributes } from 'react';
import styles from './CustomInput.module.css';

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  wrapperClassName?: string;
  labelClassName?: string;
}

function CustomInput({ label, error, wrapperClassName, labelClassName, ...inputProps }: CustomInputProps) {
  return (
    <div className={`${styles.wrapper} ${wrapperClassName ?? ''}`}>
      <fieldset className={`${styles.fieldset} ${error ? styles.fieldsetError : ''}`}>
        <legend className={`${styles.legend} ${labelClassName ?? ''}`}>{label}</legend>
        <input className={styles.input} {...inputProps} />
      </fieldset>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default CustomInput;
