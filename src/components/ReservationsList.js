import React, { useEffect, useState } from 'react';
import { API_URL } from '../config';

function ReservationsList({ clientId }) {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
  fetch(`${API_URL}/reservations/client/${clientId}`)
    .then(res => res.json())
    .then(data => {
      console.log(data);   // <== vérifier ici
      setReservations(data);
    })
    .catch(err => console.error(err));
  }, [clientId]);

  return (
    <div>
      <h2>Mes réservations</h2>
      <ul>
        {reservations.map(r => (
          <li key={r.id}>
            {r.prestation.titre} - {r.dateDebut} à {r.dateFin} ({r.status})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReservationsList;
