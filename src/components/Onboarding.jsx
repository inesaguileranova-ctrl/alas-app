import { useState } from 'react'
import { Camera, Check } from 'lucide-react'

export default function Onboarding({ onProfileCreated }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    id: `guest_${Date.now()}`,
    nombre: '',
    genero: '',
    email: '',
    fotoUrl: null,
    hijoDiscapacidad: false,
    tipoDiscapacidad: '',
    adolescente: false,
    cuidadorNeurodivergente: false,
    paletaColor: 'Verde Calma'
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, fotoUrl: reader.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 4) {
      setStep(step + 1)
    } else {
      onProfileCreated({
        ...formData,
        fechaCreacion: new Date().toISOString()
      })
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1B5E20 0%, #43A047 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '500px',
        background: 'white',
        color: '#333',
        borderRadius: '16px',
        padding: '40px 30px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 700,
            letterSpacing: '3px',
            color: '#1B5E20',
            margin: 0
          }}>ALAS</h1>
          <p style={{
            fontSize: '14px',
            color: '#666',
            letterSpacing: '1px',
            margin: '8px 0 0 0'
          }}>Acompañamiento · Lazos · Acción · Sentido</p>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div>
              <h2 style={{ color: '#1B5E20', marginBottom: '10px' }}>Bienvenida a ALAS</h2>
              <p style={{ color: '#666', marginBottom: '20px' }}>Cuéntame tu nombre</p>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
              />
              <label style={{ display: 'block', marginBottom: '10px', fontWeight: 500 }}>
                ¿Cuál es tu género?
              </label>
              <select
                name="genero"
                value={formData.genero}
                onChange={handleInputChange}
                required
              >
                <option value="">Selecciona</option>
                <option value="Mujer">Mujer</option>
                <option value="Hombre">Hombre</option>
                <option value="Otro">Otro</option>
              </select>
              <input
                type="email"
                name="email"
                placeholder="Tu email (opcional)"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ color: '#1B5E20', marginBottom: '20px' }}>Tu hijo/a</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="hijoDiscapacidad"
                  checked={formData.hijoDiscapacidad}
                  onChange={handleInputChange}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                Mi hijo/a tiene una discapacidad diagnosticada
              </label>
              {formData.hijoDiscapacidad && (
                <input
                  type="text"
                  name="tipoDiscapacidad"
                  placeholder="¿Cuál? (ej: Síndrome de Down)"
                  value={formData.tipoDiscapacidad}
                  onChange={handleInputChange}
                />
              )}
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="adolescente"
                  checked={formData.adolescente}
                  onChange={handleInputChange}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                Mi hijo/a es adolescente (13-18 años)
              </label>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ color: '#1B5E20', marginBottom: '20px' }}>Sobre ti</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="cuidadorNeurodivergente"
                  checked={formData.cuidadorNeurodivergente}
                  onChange={handleInputChange}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                Soy neurodivergente (TDAH, TEA, etc.)
              </label>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 style={{ color: '#1B5E20', marginBottom: '20px' }}>Tu perfil</h2>
              <div style={{
                border: '2px dashed #1B5E20',
                borderRadius: '12px',
                padding: '30px',
                textAlign: 'center',
                cursor: 'pointer',
                background: '#E8F5E9',
                marginBottom: '20px'
              }}>
                <label htmlFor="photo-input" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  color: '#1B5E20',
                  fontWeight: 600
                }}>
                  <Camera size={40} />
                  <span>Sube una foto (opcional)</span>
                </label>
                <input
                  id="photo-input"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
                {formData.fotoUrl && (
                  <img src={formData.fotoUrl} alt="Perfil" style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '12px',
                    marginTop: '15px',
                    objectFit: 'cover',
                    border: '3px solid #1B5E20'
                  }} />
                )}
              </div>

              <label style={{ display: 'block', marginBottom: '10px', fontWeight: 500 }}>
                Paleta de colores
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px'
              }}>
                {[
                  { name: 'Verde Calma', color: '#1B5E20' },
                  { name: 'Azul Sereno', color: '#0D47A1' },
                  { name: 'Lavanda Relajante', color: '#512DA8' },
                  { name: 'Arena', color: '#8D6E63' }
                ].map(palette => (
                  <button
                    key={palette.name}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, paletaColor: palette.name }))}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px',
                      border: `${formData.paletaColor === palette.name ? '3px' : '2px'} solid ${palette.color}`,
                      borderRadius: '8px',
                      background: 'white',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '14px'
                    }}
                  >
                    <div style={{
                      backgroundColor: palette.color,
                      width: '30px',
                      height: '30px',
                      borderRadius: '6px'
                    }}></div>
                    {palette.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{
            display: 'flex',
            gap: '12px',
            marginTop: '20px'
          }}>
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                style={{
                  flex: 1,
                  padding: '14px 24px',
                  background: '#E8F5E9',
                  color: '#1B5E20',
                  border: '2px solid #1B5E20',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Atrás
              </button>
            )}
            <button
              type="submit"
              style={{
                flex: 1,
                padding: '14px 24px',
                background: 'linear-gradient(135deg, #1B5E20 0%, #43A047 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {step === 4 ? 'Comenzar' : 'Siguiente'} <Check size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
