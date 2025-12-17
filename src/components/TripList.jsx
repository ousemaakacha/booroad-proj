import { Link } from 'react-router-dom';

const trips = [
  { id: 1, destination: 'Parigi', startDate: '2025-06-01', endDate: '2025-06-10' },
  { id: 2, destination: 'Londra', startDate: '2025-07-05', endDate: '2025-07-12' },
  { id: 3, destination: 'Roma', startDate: '2025-08-15', endDate: '2025-08-22' },
];

function TripList() {
  return (
    <div>
      <h1 className="text-center mb-4">Lista dei Viaggi</h1>
      <ul className="list-group">
        {trips.map(trip => (
          <li key={trip.id} className="list-group-item d-flex justify-content-between align-items-center">
            <Link to={`/trip/${trip.id}`} className="text-decoration-none">
              {trip.destination} - {trip.startDate} a {trip.endDate}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TripList;
