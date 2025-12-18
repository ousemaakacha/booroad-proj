import { Link } from 'react-router-dom';

const trips = [
  { id: 1, destination: 'Parigi', startDate: '2025-06-01', endDate: '2025-06-10', image: '/assets/paris.jpg' },
  { id: 2, destination: 'Londra', startDate: '2025-07-05', endDate: '2025-07-12', image: '/assets/londra.jpg' },
  { id: 3, destination: 'Roma', startDate: '2025-08-15', endDate: '2025-08-22', image: '/assets/roma.jpg' },
  { id: 4, destination: 'New York', startDate: '2025-09-10', endDate: '2025-09-20', image: '/assets/newyork.webp' },
];

function TripList() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Lista dei Viaggi</h1>
      <div className="row row-cols-1 row-cols-md-4 g-4">
        {trips.map(trip => (
          <div key={trip.id} className="col">
            <div className="card">
              <img src={trip.image} className="card-img-top card-img-custom"  alt={trip.destination} />
              <div className="card-body">
                <h5 className="card-title">{trip.destination}</h5>
                <p className="card-text">Dal {trip.startDate} al {trip.endDate}</p>
                <Link to={`/trip/${trip.id}`} className="btn btn-primary">Dettagli</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TripList;

