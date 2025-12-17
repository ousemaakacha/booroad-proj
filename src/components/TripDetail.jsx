import { useParams } from 'react-router-dom';

const trips = [
  { id: 1, destination: 'Parigi', startDate: '2025-06-01', endDate: '2025-06-10', description: 'Un viaggio romantico a Parigi.' },
  { id: 2, destination: 'Londra', startDate: '2025-07-05', endDate: '2025-07-12', description: 'Un tour tra i luoghi storici di Londra.' },
  { id: 3, destination: 'Roma', startDate: '2025-08-15', endDate: '2025-08-22', description: 'Esplorazione della città eterna.' },
];

function TripDetail() {
  const { id } = useParams();
  const trip = trips.find(t => t.id === parseInt(id));

  return (
    <div>
      <h1 className="text-center mb-4">Dettagli Viaggio</h1>
      {trip ? (
        <div className="card">
          <div className="card-body">
            <h2 className="card-title">{trip.destination}</h2>
            <p className="card-text">
              <strong>Data Inizio:</strong> {trip.startDate}
            </p>
            <p className="card-text">
              <strong>Data Fine:</strong> {trip.endDate}
            </p>
            <p className="card-text">
              <strong>Descrizione:</strong> {trip.description}
            </p>
          </div>
        </div>
      ) : (
        <div className="alert alert-danger" role="alert">
          Viaggio non trovato.
        </div>
      )}
    </div>
  );
}

export default TripDetail;
