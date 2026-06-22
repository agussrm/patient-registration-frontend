import { useEffect } from 'react';
import Modal from './Modal';
import Loader from './Loader';
import styles from './SubmissionModal.module.css';

export type SubmissionState = 'pending' | 'success' | 'error';

interface SubmissionModalProps {
  state: SubmissionState;
  errorMessage?: string | null;
  onClose: () => void;
}

const AUTO_CLOSE_DELAY_MS = 1500;

function SubmissionModal({ state, errorMessage, onClose }: SubmissionModalProps) {
  useEffect(() => {
    if (state !== 'success') return;
    const timer = setTimeout(onClose, AUTO_CLOSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state, onClose]);

  return (
    <Modal onClose={onClose} dismissible={state !== 'pending'}>
      {state === 'pending' && (
        <div key="pending" className={styles.content}>
          <Loader />
          <p>Submitting patient...</p>
        </div>
      )}
      {state === 'success' && (
        <div key="success" className={styles.content}>
          <span className={styles.successIcon}>✓</span>
          <p>Patient registered successfully</p>
        </div>
      )}
      {state === 'error' && (
        <div key="error" className={styles.content}>
          <span className={styles.errorIcon}>✕</span>
          <p>{errorMessage ?? 'Something went wrong'}</p>
          <button className={styles.closeButton} onClick={onClose}>
            Close
          </button>
        </div>
      )}
    </Modal>
  );
}

export default SubmissionModal;
