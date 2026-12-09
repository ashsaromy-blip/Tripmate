
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../api/axios';

const Dashboard = () => {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch trips from backend
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await API.get('/trips');
        setTrips(response.data);
      } catch (err) {
        setError('Failed to load trips');
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleClick = () => {
    navigate('/create-trip');
  };

  const handleDetail = (id) => {
    navigate(`/trip/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/create-trip?id=${id}`);
  };

  const handleItinerary = (id) => {
    navigate(`/itinerary?id=${id}`);
  };

  // Delete trip from backend
  const handleDelete = async (id) => {
    try {
      await API.delete(`/trips/${id}`);
      setTrips(trips.filter((trip) => trip._id !== id));
    } catch (err) {
      alert('Failed to delete trip');
    }
  };

  const filteredTrips = trips.filter((trip) =>
    trip.destination?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="dashboard-container">

      <section className="dashboard-welcome">
        <h1>Welcome to TripMate</h1>
        <p>Manage your trips and bookings</p>
      </section>

      <section className="dashboard-actions">
        <input
          type="text"
          className="search-input"
          placeholder="Search for trips"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button
          className="create-trip-btn"
          onClick={handleClick}
        >
          Create New Trip
        </button>
      </section>

      <section className="my-trips-section">
        <h2>My Trips</h2>

        {loading && <p>Loading trips...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="trips-container">

            {filteredTrips.length > 0 ? (
              filteredTrips.map((trip) => (
                <div className="trip-card" key={trip._id}>

                  {trip.tripImage && (
                    <img
                      src={trip.tripImage}
                      alt={trip.destination}
                      className="trip-card-image"
                    />
                  )}

                  <h2>{trip.destination}</h2>

                  <p>Start Date: {trip.startDate?.slice(0, 10)}</p>
                  <p>End Date: {trip.endDate?.slice(0, 10)}</p>
                  <p>Budget: ₹{trip.budget}</p>

                  <button onClick={() => handleDetail(trip._id)}>
                    View Details
                  </button>

                  <button onClick={() => handleEdit(trip._id)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(trip._id)}>
                    Delete
                  </button>

                  <button onClick={() => handleItinerary(trip._id)}>
                    View Itinerary
                  </button>

                </div>
              ))
            ) : (
              <p>No trips found.</p>
            )}

          </div>
        )}

      </section>
    </section>
  );
};

export default Dashboard;
