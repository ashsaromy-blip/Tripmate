
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../api/axios';
import './TripDetails.css';

const TripDetails = () => {
  const { id } = useParams();
  const nav = useNavigate();

  const [selectedTrip, setSelectedTrip] = useState(null);

  useEffect(() => {
    const getTrip = async () => {
      try {
        const result = await API.get(`/trips/${id}`);
        setSelectedTrip(result.data);
      } catch (error) {
        console.log(error);
      }
    };

    getTrip();
  }, [id]);

  if (selectedTrip === null) {
    return <h2>Loading trip...</h2>;
  }

  return (
    <main className="trip-details-container">

      <h1>Trip Details</h1>

      {selectedTrip.tripImage && (
        <div className="trip-details-image">
          <img
            src={selectedTrip.tripImage}
            alt={selectedTrip.destination}
          />
        </div>
      )}

      <section className="trip-destination">
        <h2>{selectedTrip.destination}</h2>
      </section>

      <section className="trip-info-section">

        <div>
          <h3>Start Date</h3>
          <p>{selectedTrip.startDate?.slice(0, 10)}</p>
        </div>

        <div>
          <h3>End Date</h3>
          <p>{selectedTrip.endDate?.slice(0, 10)}</p>
        </div>

        <div>
          <h3>Budget</h3>
          <p>₹{selectedTrip.budget}</p>
        </div>

        <div>
          <h3>Description</h3>
          <p>{selectedTrip.description}</p>
        </div>

      </section>

      <div className="trip-actions">

        <button
          className="itinerary-btn"
          onClick={() => nav(`/itinerary?id=${selectedTrip._id}`)}
        >
          View Itinerary
        </button>

        <button
          className="expense-btn"
          onClick={() => nav(`/expense-tracker?id=${selectedTrip._id}`)}
        >
          Expense Tracker
        </button>

      </div>

    </main>
  );
};

export default TripDetails;
