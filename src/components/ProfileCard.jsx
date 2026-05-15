import { LogOut, Mail, Heart } from 'lucide-react'

export default function ProfileCard({ profile, onLogout }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1B5E20 0%, #43A047 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        {profile.fotoUrl && (
          <img src={profile.fotoUrl} alt="Perfil" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '4px solid white',
            objectFit: 'cover',
            marginBottom: '16px'
          }} />
        )}
        <h2 style={{ margin: 0, fontSize: '24px' }}>{profile.nombre}</h2>
        <p style={{ fontSize: '14px', opacity: 0.9, margin: '4px 0 0 0' }}>Cuidador/a con propósito</p>
      </div>

      <div style={{ padding: '30px 20px' }}>
        <div style={{ marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
          <label style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, margin: 0, display: 'block', marginBottom: '8px' }}>Email</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', color: '#333' }}>
            <Mail size={16} />
            {profile.email || 'No registrado'}
          </div>
        </div>

        <div style={{ marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
          <label style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, margin: 0, display: 'block', marginBottom: '8px' }}>Género</label>
          <p style={{ margin: 0, fontSize: '16px', color: '#333' }}>{profile.genero}</p>
        </div>

        <div style={{ marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
          <label style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, margin: 0, display: 'block', marginBottom: '8px' }}>Paleta de Colores</label>
          <p style={{ margin: 0, fontSize: '16px', color: '#333' }}>{profile.paletaColor}</p>
        </div>

        {profile.hijoDiscapacidad && (
          <div style={{ marginBottom: '24px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
            <label style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, margin: 0, display: 'block', marginBottom: '8px' }}>Mi hijo/a</label>
            <p style={{ margin: 0, fontSize: '16px', color: '#333' }}>{profile.tipoDiscapacidad || 'Con discapacidad'}</p>
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', fontWeight: 600, margin: 0, display: 'block', marginBottom: '8px' }}>Perfil</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {profile.adolescente && <span style={{ background: '#1B5E20', color: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Adolescente</span>}
            {profile.cuidadorNeurodivergente && <span style={{ background: '#1B5E20', color: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Neurodivergente</span>}
            {profile.hijoDiscapacidad && <span style={{ background: '#1B5E20', color: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Cuidador/a</span>}
          </div>
        </div>
      </div>

      <div style={{ padding: '20px', borderTop: '1px solid #eee' }}>
        <button onClick={onLogout} style={{
          width: '100%',
          background: '#ff6b6b',
          color: 'white',
          padding: '12px',
          border: 'none',
          borderRadius: '8px',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}>
          <LogOut size={20} />
          Cerrar Sesión
        </button>
      </div>

      <div style={{
        background: '#E8F5E9',
        padding: '24px 20px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        color: '#1B5E20',
        fontSize: '14px',
        lineHeight: '1.6'
      }}>
        <Heart size={40} />
        <p style={{ margin: 0 }}>Tu esfuerzo como cuidador/a es valioso.</p>
      </div>
    </div>
  )
}
