export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: '16px',
    md: '24px',
    lg: '32px',
  }

  return (
    <div
      className={className}
      style={{
        width: sizes[size],
        height: sizes[size],
        border: '2px solid #e5e7eb',
        borderTopColor: '#2563eb',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }}
    />
  )
}

export function LoadingPage({ text = 'Loading...' }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
      }}
    >
      <Spinner size="lg" />
      <p style={{ color: '#6b7280' }}>{text}</p>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
