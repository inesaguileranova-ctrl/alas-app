import { Play } from 'lucide-react'

const ACTIVITIES = [
  { id: 'AC_01', titulo: 'Respiración 4-7-8', duracion: '7 minutos', categoria: 'Para Mí' },
  { id: 'VH_01', titulo: 'Juego de Manos', duracion: '5 minutos', categoria: 'Con mi Hijo/a' },
  { id: 'RR_01', titulo: 'Respiración 4-4-6', duracion: '3 minutos', categoria: 'Relajo' }
]

export default function Dashboard({ profile }) {
  const categories = [
    { id: 'AC', titulo: 'Para Mí', icon: '🧘', color: '#FF6B6B', count: 20 },
    { id: 'VH', titulo: 'Con mi Hijo/a', icon: '👨‍👧', color: '#4ECDC4', count: 20 },
    { id: 'RR', titulo: 'Relajo', icon: '🌬️', color: '#95E1D3', count: 20 }
  ]

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        background: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
        marginBottom: '24px'
      }}>
        <div>
          <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '4px' }}>Hola, {profile.nombre}</h2>
          <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>¿Qué necesitas hoy?</p>
        </div>
        {profile.fotoUrl && (
          <img src={profile.fotoUrl} alt="Perfil" style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '3px solid #1B5E20'
          }} />
        )}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {[
          { num: '60', label: 'Actividades' },
          { num: '0', label: 'Hechas hoy' },
          { num: '0', label: 'Diario' }
        ].map((stat, i) => (
          <div key={i} style={{
            background: 'white',
            padding: '16px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
            borderLeft: '4px solid #1B5E20'
          }}>
            <span style={{ display: 'block', fontSize: '24px', fontWeight: 700, color: '#1B5E20' }}>{stat.num}</span>
            <span style={{ fontSize: '12px', color: '#999' }}>{stat.label}</span>
          </div>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {categories.map(cat => (
          <button key={cat.id} style={{
            background: `${cat.color}15`,
            border: `2px solid ${cat.color}`,
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ fontSize: '40px' }}>{cat.icon}</div>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#333' }}>{cat.titulo}</h3>
            <p style={{ margin: 0, fontSize: '12px', color: '#999' }}>{cat.count} actividades</p>
            <div style={{
              backgroundColor: cat.color,
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 'auto'
            }}>
              <Play size={16} fill="white" color="white" />
            </div>
          </button>
        ))}
      </div>

      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
      }}>
        <h3 style={{ marginBottom: '16px', color: '#333', borderBottom: '2px solid #E8F5E9', paddingBottom: '12px', margin: 0 }}>
          Recomendadas para ti
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
          {ACTIVITIES.map(act => (
            <div key={act.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: '#E8F5E9',
              borderRadius: '8px',
              borderLeft: '4px solid #1B5E20'
            }}>
              <div>
                <h4 style={{ margin: 0, fontSize: '16px', color: '#333' }}>{act.titulo}</h4>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#999' }}>{act.duracion}</p>
              </div>
              <button style={{
                background: '#1B5E20',
                color: 'white',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}>
                Iniciar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
