export default function Footer() {
  return (
    <footer style={{
      background: '#f5f5f5',
      borderTop: '1px solid #ddd',
      padding: '20px',
      marginTop: 'auto',
      textAlign: 'center',
      fontSize: '13px',
      color: '#666',
      lineHeight: '1.6'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{ margin: '6px 0' }}>ALAS © 2024 - Inés Aguilera Vega · Iquique, Chile</p>
        <p style={{ margin: '6px 0' }}>Acompañamiento · Lazos · Acción · Sentido</p>
        <p style={{ fontSize: '12px', margin: '6px 0', color: '#888' }}>
          Versión Free sin API keys | Datos guardados localmente
        </p>
      </div>
    </footer>
  )
}
