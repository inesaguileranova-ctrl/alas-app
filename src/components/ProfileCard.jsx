import { useState } from 'react';
import './ProfileCard.css';

export default function ProfileCard({ profile, onLogout, onProfileUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);

  const handleSave = () => {
    onProfileUpdate(editForm);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Mi Perfil</h2>

        {!isEditing ? (
          <div className="profile-view">
            <div className="profile-avatar">
              {editForm.fotoUrl ? (
                <img src={editForm.fotoUrl} alt="Foto" />
              ) : (
                <div className="avatar-placeholder">📷</div>
              )}
            </div>

            <div className="profile-info">
              <p><strong>Nombre:</strong> {editForm.nombre}</p>
              <p><strong>Género:</strong> {editForm.genero || 'No especificado'}</p>
              <p><strong>Email:</strong> {editForm.email || 'No especificado'}</p>
              {editForm.hijoDiscapacidad && (
                <p><strong>Tipo de discapacidad:</strong> {editForm.tipoDiscapacidad}</p>
              )}
              <p><strong>Paleta:</strong> {editForm.paletaColor}</p>
            </div>

            <div className="button-group">
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                ✏️ Editar
              </button>
              <button className="btn-logout" onClick={onLogout}>
                🚪 Cerrar sesión
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-edit">
            <input
              type="text"
              value={editForm.nombre}
              onChange={(e) => handleChange('nombre', e.target.value)}
              className="input-field"
            />
            <select
              value={editForm.paletaColor}
              onChange={(e) => handleChange('paletaColor', e.target.value)}
              className="input-field"
            >
              <option>Verde Calma</option>
              <option>Azul Sereno</option>
              <option>Lavanda Relajante</option>
              <option>Arena</option>
            </select>
            <div className="button-group">
              <button className="btn-secondary" onClick={() => setIsEditing(false)}>
                Cancelar
              </button>
              <button className="btn-primary" onClick={handleSave}>
                Guardar
              </button>
            </div>
          </div>
        )}

        <p className="version-free">📱 Versión Free · Datos guardados en tu celular</p>
      </div>
    </div>
  );
}
