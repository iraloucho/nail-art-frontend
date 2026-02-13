import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import './ReservationForm.css';

function ReservationForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [prestationId, setPrestationId] = useState('');
  const [prestations, setPrestations] = useState([]);
  const [capsuleId, setCapsuleId] = useState('');
  const [capsules, setCapsules] = useState([]);
  const [description, setDescription] = useState('');
  const [instagram, setInstagram] = useState('');
  const [photos, setPhotos] = useState([]);
  const [message, setMessage] = useState(null);
  const [dateJour, setDateJour] = useState('');
  const navigate = useNavigate();

  // 🔄 Récupère les prestations disponibles
  useEffect(() => {
    fetch(`${API_URL}/prestations`, {
      headers: {
        'Authorization': 'Basic ' + btoa('user:password')
      },
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        console.log("Prestations reçues :", data);
        setPrestations(data);
      })
      .catch(err => console.error("Erreur fetch prestations :", err));
  }, []);

  // 🔄 Récupère les capsules disponibles
  useEffect(() => {
    fetch(`${API_URL}/capsules`, {
      headers: {
        'Authorization': 'Basic ' + btoa('user:password')
      },
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        console.log("Capsules reçues :", data);
        setCapsules(data);
      })
      .catch(err => console.error("Erreur fetch capsules :", err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('dateJour', dateJour);
    formData.append('prestationId', prestationId);
    if (capsuleId) {
      formData.append('capsuleId', capsuleId);
    }
    formData.append('description', description);
    formData.append('instagram', instagram);
    photos.forEach(file => formData.append('photos', file));

    fetch(`${API_URL}/reservations`, {
      method: 'POST',
      headers: { 
        'Authorization': 'Basic ' + btoa('user:password')
      },
      body: formData,
      credentials: 'include'
    })
    .then(async res => {
      if (!res.ok) {
        let errorMessage = 'Erreur inconnue';
        try {
          const errorData = await res.clone().json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          const text = await res.text();
          if (text) errorMessage = text;
        }
        throw new Error(errorMessage);
      }
      return res.json();
    })
    .then(() => {
      setMessage({ type: 'success', text: 'Réservation confirmée 💅' });
      setName('');
      setPhone('');
      setDateJour('');
      setPrestationId('');
      setCapsuleId('');
      setDescription('');
      setInstagram('');
      setPhotos([]);
    })
    .catch(err => {
      setMessage({ type: 'error', text: err.message });
    });
  };

  return (
    <div className="reservation-form-container">
      <form className="reservation-form" onSubmit={handleSubmit}>
        <h2>Réserver un rendez-vous</h2>

        <label>Prénom :</label>
        <input
          className="form-input"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Votre nom"
          required
        />

        <label>Téléphone :</label>
        <input
          className="form-input"
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Votre numéro"
          required
        />

        <label>Instagram :</label>
        <input
          className="form-input"
          type="text"
          value={instagram}
          onChange={e => setInstagram(e.target.value)}
          placeholder="@votre_compte"
        />

        <label>Date de la prestation (à 14h mais dm moi si tu veux modifier l'horaire):</label>
        <input
          className="form-input"
          type="date"
          value={dateJour}
          onChange={e => setDateJour(e.target.value)}
          required
        />

        <label>Prestation (dépose offerte si nouvelle pose réalisée, et 5 euros supplémentaires pour la taille XL): </label>
        <select
          className="form-select"
          value={prestationId}
          onChange={e => setPrestationId(e.target.value)}
          required
        >
          <option value="">-- Choisir une prestation --</option>
          {prestations.map(p => (
            <option key={p.id} value={p.id}>
              {p.titre} ({p.dureeMinutes} min)
            </option>
          ))}
        </select>

        <label>Forme des capsules :</label>
        <select
          className="form-select"
          value={capsuleId}
          onChange={e => setCapsuleId(e.target.value)}
        >
          <option value="">-- Choisir une capsule --</option>
          {capsules.map(c => (
            <option key={c.id} value={c.id}>
              {c.titre}
            </option>
          ))}
        </select>

        <label>Photos d'inspiration :</label>
        <input
          className="form-input"
          type="file"
          accept="image/*"
          multiple
          onChange={e => setPhotos(Array.from(e.target.files))}
        />
        
        {photos.length > 0 && (
          <div className="photos-preview">
            <p className="preview-label">Photos sélectionnées ({photos.length}) :</p>
            <div className="preview-grid">
              {photos.map((photo, idx) => (
                <div key={idx} className="photo-item">
                  <img src={URL.createObjectURL(photo)} alt={`aperçu ${idx + 1}`} />
                  <p className="photo-name">{photo.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <label>Précisions :</label>
        <textarea
          className="form-textarea"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Décrivez ce que vous voulez (couleur, motif, etc.)"
        />

        <button type="submit" className="btn-grad">Réserver</button>
        <button type="button" className="btn-return" onClick={() => navigate('/')}>
          Retour à l'accueil
        </button>
      </form>
      {message && (
        <div className={`reservation-message ${message.type}`}>
            {message.text}
            {message.type === 'success' && (
              <button 
                type="button" 
                className="btn-return"
                onClick={() => navigate('/')}
              >
                Retour à l'accueil
              </button>
            )}
          </div>
      )}
    </div>
  );
}

export default ReservationForm;
