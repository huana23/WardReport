import { Outlet } from 'react-router-dom'

export function MainLayout() {
  return (
    <div>
      <header style={styles.header}>
        <div style={styles.container}>
          <h1 style={styles.logo}>WardReport</h1>
          <nav style={styles.nav}>
            <a href="/" style={styles.navLink}>
              Home
            </a>
            <a href="/login" style={styles.navLink}>
              Login
            </a>
          </nav>
        </div>
      </header>
      <main style={styles.main}>
        <Outlet />
      </main>
      <footer style={styles.footer}>
        <p>© 2026 WardReport. All rights reserved.</p>
      </footer>
    </div>
  )
}

const styles = {
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e5e7eb',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#2563eb',
    margin: 0,
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
  },
  navLink: {
    color: '#374151',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  main: {
    minHeight: 'calc(100vh - 140px)',
  },
  footer: {
    padding: '1.5rem',
    textAlign: 'center',
    borderTop: '1px solid #e5e7eb',
    color: '#6b7280',
  },
}
