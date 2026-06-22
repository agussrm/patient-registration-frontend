import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ExpandableCard } from "../../components/ExpandableCard";
import { useInfinitePatients } from "./hooks";
import styles from "./PatientList.module.css";
import Button from "../../components/Button";
import Loader from "../../components/Loader";

function PatientList() {
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfinitePatients();

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) return <Loader />;
  if (error) return <p>Failed to load patients: {error.message}</p>;

  const patients = data?.pages.flat() ?? [];

  return (
    <div className={styles.page}>
      <h2>Patients</h2>
      <div className={styles.addButtonWrapper}>
        <Button onClick={() => navigate("/patients/new")}>
          Add new patient
        </Button>
      </div>
      {patients.length === 0 ? (
        <p className={styles.emptyState}>No patients registered yet.</p>
      ) : (
        <ul className={styles.wrapper}>
          {patients.map((patient) => (
            <ExpandableCard 
            key={patient.id} 
            patient={patient}>
            
            </ExpandableCard>
          ))}
        </ul>
      )}
      <div ref={sentinelRef} />
      {isFetchingNextPage && <Loader />}
      
    </div>
  );
}

export default PatientList;
