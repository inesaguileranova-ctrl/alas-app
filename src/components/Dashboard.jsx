import './Dashboard.css';

const ACTIVITIES = [
  { id: 'AC_01', name: 'Respiración 4-7-8', duration: 7, category: 'Para Mí' },
  { id: 'AC_02', name: 'Gratitud 3 logros', duration: 6, category: 'Para Mí' },
  { id: 'VH_01', name: 'Cuentacuentos interactivo', duration: 15, category: 'Con mi Hijo/a' },
  { id: 'VH_02', name: 'Yoga animales', duration: 12, category: 'Con mi Hijo/a' },
  { id: 'RR_01', name: 'Respiración 4-4-6', duration: 5, category: 'Relajo' },
  { id: 'RR_02', name: 'Escaneo corporal', duration: 10, category: 'Relajo' },
];

export default function Dashboard({ profile }) {
  const handleActivityClick = (activity) => {
    alert(`🎯 Iniciando: ${activity.name}\n⏱️ Duración: ${activity.duration} minutos\n\n📱 Versión Free - Datos guardados localmente`);
  };

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h2>Hola, {profile.nombre}! 👋</h2>
        <p className="subtitle">ALAS · Versión Free · Datos guardados en tu celular</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-num">60</div>
          <div className="stat-label">Actividades</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">0</div>
          <div className="stat-label">Hoy</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">0</div>
          <div className="stat-label">Total</div>
        </div>
      </div>

      <div className="categories">
        <div className="category-badge">🧘 Para Mí</div>
        <div className="category-badge">👨‍👧 Con mi Hijo/a</div>
        <div className="category-badge">🌬️ Relajo</div>
      </div>

      <div className="recommendations">
        <h3>Recomendadas para ti</h3>
        {ACTIVITIES.slice(0, 3).map(activity => (
          <div key={activity.id} className="activity-card">
            <div className="activity-info">
              <h4>{activity.name}</h4>
              <p>{activity.duration} minutos</p>
            </div>
            <button 
              className="btn-start"
              onClick={() => handleActivityClick(activity)}
            >
              Iniciar
            </button>
          </div>
        ))}
      </div>

      <div className="more-activities">
        <h3>Todas las actividades</h3>
        {ACTIVITIES.map(activity => (
          <div key={activity.id} className="activity-item">
            <span>{activity.name} ({activity.duration} min)</span>
            <button 
              className="btn-sm"
              onClick={() => handleActivityClick(activity)}
            >
              ▶
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
