export function HomePage() {
  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Welcome to WardReport</h1>
        <p style={styles.subtitle}>
          Hệ thống báo cáo phường/xã thông minh, hiệu quả và dễ sử dụng
        </p>
      </section>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem 1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  hero: {
    textAlign: 'center',
    padding: '4rem 2rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#6b7280',
  },
}
