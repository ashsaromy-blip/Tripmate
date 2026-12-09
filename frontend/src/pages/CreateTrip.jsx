
import './CreateTrip.css';
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import API from '../api/axios';

const CreateTrip = () => {
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [numberTravellers, setNumberTravellers] = useState(1);
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [tripImage, setTripImage] = useState('');

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const tripId = searchParams.get('id');

  // Fetch existing trip when editing
  useEffect(() => {
    if (tripId) {
      const getTrip = async () => {
        try {
          const response = await API.get(`/trips/${tripId}`);

          console.log('EDIT TRIP DATA:', response.data);

          const trip = response.data;

          setDestination(trip.destination || '');
          setStartDate(trip.startDate?.slice(0, 10) || '');
          setEndDate(trip.endDate?.slice(0, 10) || '');
          setBudget(trip.budget || '');
          setDescription(trip.description || '');
          setTripImage(trip.tripImage || '');

        } catch (error) {
          console.log('Error fetching trip:', error);
          alert('Unable to load trip details');
        }
      };

      getTrip();
    }
  }, [tripId]);

  // Select and compress trip image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image');
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        const image = new Image();

        image.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          const maxWidth = 800;
          const scale = Math.min(1, maxWidth / image.width);

          canvas.width = image.width * scale;
          canvas.height = image.height * scale;

          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

          const compressedImage = canvas.toDataURL('image/jpeg', 0.7);

          setTripImage(compressedImage);
        };

        image.onerror = () => {
          alert('Unable to load this image');
        };

        image.src = reader.result;
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (startDate > endDate) {
      alert('End date cannot be before start date');
      return;
    }

    const tripData = {
      title: destination,
      destination,
      startDate,
      endDate,
      budget,
      description,
      tripImage
    };

    try {
      if (tripId) {
        await API.put(`/trips/${tripId}`, tripData);
        alert('Trip updated successfully!');
      } else {
        await API.post('/trips', tripData);
        alert('Trip created successfully!');
      }

      navigate('/dashboard');

    } catch (error) {
      console.log('ERROR:', error);
      console.log('RESPONSE:', error.response?.data);
      console.log('STATUS:', error.response?.status);

      alert(error.response?.data?.message || 'Failed to save trip');
    }
  };

  return (
    <section className="create-trip-container">
      <div className="create-trip-card">
        <h2>{tripId ? 'Edit Your Trip' : 'Plan Your Next Adventure'}</h2>
        <p>{tripId ? 'Update your trip details' : 'Enter your trip details'}</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="destination">Destination</label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
            required
          />

          <label htmlFor="startDate">Start Date</label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />

          <label htmlFor="endDate">End Date</label>
          <input
            type="date"
            id="endDate"
            min={startDate}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />

          <label htmlFor="travellers">Number of travellers</label>
          <input
            type="number"
            id="travellers"
            value={numberTravellers}
            onChange={(e) => setNumberTravellers(Number(e.target.value))}
            min="1"
            required
          />

          <label htmlFor="budget">Budget (₹)</label>
          <input
            type="number"
            id="budget"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            min="0"
            required
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter trip details"
          />

          <label htmlFor="tripImage">Trip Image</label>
          <input
            type="file"
            id="tripImage"
            accept="image/*"
            onChange={handleImageChange}
          />

          {tripImage && (
            <div className="image-preview">
              <img src={tripImage} alt="Trip Preview" />
            </div>
          )}

          <button type="submit">
            {tripId ? 'Update Trip' : 'Create Trip'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreateTrip;
