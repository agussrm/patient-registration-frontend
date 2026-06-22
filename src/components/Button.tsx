import type { MouseEventHandler, ReactNode } from "react";
import styles from './Button.module.css';

interface ButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
  disabled?: boolean;
}

const Button = ({ onClick, children, disabled }: ButtonProps) => {
  return (
    <button onClick={onClick} className={styles.button} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
