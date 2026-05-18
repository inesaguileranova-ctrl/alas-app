import { useState } from 'react';
import './Onboarding.css';

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    nombre: '',
    genero: '',
    email: '',
    hijoDiscapacidad: false,
    tipoDiscapacidad: '',
    adolescente: false,
    cuidadorNeurodivergente: false,
    paletaColor: 'Verde Calma',
    fotoUrl: null,
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        handleChange('fotoUrl', event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete({
        id: `user_${Date.now()}`,
        ...form,
        fechaCreacion: new Date().toISOString(),
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <h1>ALAS</h1>
        <p className="onboarding-subtitle">Acompañamiento · Lazos · Acción · Sentido</p>

        {step === 1 && (
          <div className="form-section">
            <h2>Bienvenida a ALAS</h2>
            <input
              type="text"
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={(e) => handleChange('nombre', e.target.value)}
              className="input-field"
            />
            <select
              value={form.genero}
              onChange={(e) => handleChange('genero', e.target.value)}
              className="input-field"
            >
              <option value="">Selecciona tu género</option>
              <option value="Mujer">Mujer</option>
              <option value="Hombre">Hombre</option>
              <option value="Otro">Otro</option>
            </select>
            <input
              type="email"
              placeholder="Tu email (opcional)"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="input-field"
            />
          </div>
        )}

        {step === 2 && (
          <div className="form-section">
            <h2>Tu hijo/a</h2>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.hijoDiscapacidad}
                onChange={(e) => handleChange('hijoDiscapacidad', e.target.checked)}
              />
              Mi hijo/a tiene discapacidad
            </label>
            {form.hijoDiscapacidad && (
              <input
                type="text"
                placeholder="¿Cuál?"
                value={form.tipoDiscapacidad}
                onChange={(e) => handleChange('tipoDiscapacidad', e.target.value)}
                className="input-field"
              />
            )}
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.adolescente}
                onChange={(e) => handleChange('adolescente', e.target.checked)}
              />
              Es adolescente (13-18)
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="form-section">
            <h2>Sobre ti</h2>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.cuidadorNeurodivergente}
                onChange={(e) => handleChange('cuidadorNeurodivergente', e.target.checked)}
              />
              Soy neurodivergente
            </label>
          </div>
        )}

        {step === 4 && (
          <div className="form-section">
            <h2>Tu perfil</h2>
            <div className="photo-upload">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                id="photo-input"
                className="file-input"
              />
              <label htmlFor="photo-input" className="photo-label">
                {form.fotoUrl ? '✓ Foto cargada' : '📸 Cargar foto'}
              </label>
            </div>
            <select
              value={form.paletaColor}
              onChange={(e) => handleChange('paletaColor', e.target.value)}
              className="input-field"
            >
              <option>Verde Calma</option>
              <option>Azul Sereno</option>
              <option>Lavanda Relajante</option>
              <option>Arena</option>
            </select>
          </div>
        )}

        <div className="button-group">
          {step > 1 && (
            <button className="btn-secondary" onClick={handleBack}>
              Atrás
            </button>
          )}
          <button className="btn-primary" onClick={handleNext}>
            {step === 4 ? 'Comenzar' : 'Siguiente'}
          </button>
        </div>

        <p className="version-free">📱 Versión Free · Datos guardados en tu celular</p>
      </div>
    </div>
  );
}
