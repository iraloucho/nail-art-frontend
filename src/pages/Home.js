import React from 'react';
import ReservationsList from '../components/ReservationsList';
import ReservationCalendar from '../components/ReservationCalendar';
import ReservationForm from '../components/ReservationForm';

function Home() {
  const clientId = 1; // Exemple, tu peux récupérer dynamiquement

  return (
    <div>
      <h1>Bienvenue sur Monailz</h1>
      <ReservationForm clientId={clientId} />
      <ReservationsList clientId={clientId} />
      <ReservationCalendar clientId={clientId} />
    </div>
  );
}

export default Home;
