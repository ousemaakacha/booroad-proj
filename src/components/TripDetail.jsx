import { useParams } from 'react-router-dom';

const trips = [
  { id: 1, destination: 'Parigi', startDate: '2025-06-01', endDate: '2025-06-10', image: '/assets/paris.jpg', description: 'Un viaggio romantico a Parigi.' },
  { id: 2, destination: 'Londra', startDate: '2025-07-05', endDate: '2025-07-12', image: '/assets/londra.jpg', description: 'Esplora la storia e la cultura di Londra.' },
  { id: 3, destination: 'Roma', startDate: '2025-08-15', endDate: '2025-08-22', image: '/assets/roma.jpg', description: 'Scopri le meraviglie di Roma.' },
  { id: 4, destination: 'New York', startDate: '2025-09-10', endDate: '2025-09-20', image: '/assets/newyork.webp', description: "Vivere l'energia della città più grande del mondo." },
];

function TripDetail() {
  const { id } = useParams();
  const trip = trips.find(t => t.id == parseInt(id));

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Dettagli Viaggio</h1>
      {trip ? (
        <div className="row">
          <div className="col-md-8">
            <img src={trip.image} className="img-fluid rounded" alt={trip.destination} />
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body gap-2">
                <h2 className="card-title">{trip.destination}</h2>
                <p className="card-text"><strong>Data Inizio:</strong> {trip.startDate}</p>
                <p className="card-text"><strong>Data Fine:</strong> {trip.endDate}</p>
                <p className="card-text"><strong>Descrizione:</strong> {trip.description}</p>
              </div>
            </div>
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
