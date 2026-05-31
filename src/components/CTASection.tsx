import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './CTASection.module.css';

export function CTASection() {
  const { isAuthenticated, isLoading } = useAuth();

  // Hide CTA card kalau user sudah login
  if (isLoading || isAuthenticated) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <h2 className={styles.title}>Siap memulai karier di bidang teknologi?</h2>
          <p className={styles.subtitle}>
            Bergabunglah dengan ribuan mahasiswa yang telah mendapatkan magang impian
            mereka menggunakan mesin pencocokan berbasis keterampilan magang-in.
          </p>
          <Link to="/register" className={styles.btn}>Join magang-in Today</Link>
        </div>
      </div>
    </section>
  );
}
