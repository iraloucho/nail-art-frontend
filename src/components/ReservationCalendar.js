import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { API_URL } from '../config';
import 'react-calendar/dist/Calendar.css';
import './ReservationCalendar.css';

function ReservationCalendar({ clientId }) {
  const [blockedDates, setBlockedDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [message, setMessage] = useState('');

  const fetchReservations = () => {
    fetch(`${API_URL}/reservations/client/${clientId}`)
      .then(res => res.json())
      .then(data => {
        // on garde uniquement le jour
        const dates = data.map(r =>
          new Date(r.dateDebut.split('T')[0]).toDateString()
        );
        setBlockedDates(dates);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchReservations();
  }, [clientId]);

  const tileDisabled = ({ date, view }) => {
    if (view === 'month') {
      return blockedDates.includes(date.toDateString());
    }
    return false;
  };

  const tileClassName = ({ date, view }) => {
    if (view === 'month' && blockedDates.includes(date.toDateString())) {
      return 'reserved-date';
    }
    return null;
  };

  const handleReserve = () => {
    if (!selectedDate) return;

  const correctedDate = new Date(selectedDate);
  correctedDate.setDate(correctedDate.getDate() + 1);

    // ⚠️ on envoie dateJour maintenant
    const payload = {
      clientId: clientId,
      prestationId: 1, // fixe pour l'instant
      dateJour: correctedDate.toISOString().split('T')[0] // format YYYY-MM-DD
    };

    fetch(`${API_URL}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error('Jour déjà réservé');
        return res.json();
      })
      .then(() => {
        setMessage('✅ Réservation confirmée');
        setSelectedDate(null);
        fetchReservations(); // refresh calendrier
      })
      .catch(() => {
        setMessage('❌ Ce jour est déjà réservé');
      });
  };

  return (
    <div>
      <h2>Calendrier des réservations</h2>

      <Calendar
        tileDisabled={tileDisabled}
        tileClassName={tileClassName}
        onClickDay={setSelectedDate}
      />

      {selectedDate && !blockedDates.includes(selectedDate.toDateString()) && (
        <div style={{ marginTop: '15px' }}>
          <p>
            📅 {selectedDate.toLocaleDateString()} — ⏰ 14h
          </p>
          <button onClick={handleReserve}>
            Réserver ce jour
          </button>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

export default ReservationCalendar;
