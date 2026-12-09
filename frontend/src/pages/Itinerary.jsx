
import './Itinerary.css';
import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../api/axios';

const Itinerary = () => {
  const [searchParams] = useSearchParams();
  const tripId = searchParams.get('id');

  const [activityData, setActivityData] = useState({
    activityName: '',
    date: '',
    time: '',
    description: ''
  });

  const [activities, setActivities] = useState([]);
  const [destination, setDestination] = useState('');

  // Fetch trip and activities
  useEffect(() => {
    const getActivities = async () => {
      try {
        const tripResponse = await API.get(`/trips/${tripId}`);
        setDestination(tripResponse.data.destination);

        const response = await API.get(
          `/trips/${tripId}/itinerary`
        );

        setActivities(response.data);
      } catch (error) {
        console.log('Error fetching itinerary:', error);
      }
    };

    if (tripId) {
      getActivities();
    }
  }, [tripId]);

  // Add activity
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await API.post(
        `/trips/${tripId}/itinerary`,
        {
          activity: activityData.activityName,
          date: activityData.date,
          time: activityData.time,
          description: activityData.description
        }
      );

      setActivities([
        ...activities,
        response.data.activity
      ]);

      setActivityData({
        activityName: '',
        date: '',
        time: '',
        description: ''
      });

      alert('Activity added successfully!');

    } catch (error) {
      console.log('ERROR:', error);
      console.log('RESPONSE:', error.response?.data);
      console.log('STATUS:', error.response?.status);

      alert(error.response?.data?.message || 'Failed to add activity');
    }
  };

  // Delete activity
  const handleDelete = async (activityId) => {
    try {
      await API.delete(`/itinerary/${activityId}`);

      setActivities(
        activities.filter(
          (activity) => activity._id !== activityId
        )
      );

      alert('Activity deleted successfully!');

    } catch (error) {
      console.log('Error deleting activity:', error);
      alert(error.response?.data?.message || 'Failed to delete activity');
    }
  };

  return (
    <div className="itinerary-container">
      {tripId ? (
        <>
          <h1>{destination || 'Loading trip...'}</h1>

          <form onSubmit={handleSubmit}>
            <label htmlFor="activityName">Activity Name</label>
            <input
              type="text"
              id="activityName"
              value={activityData.activityName}
              onChange={(e) =>
                setActivityData({
                  ...activityData,
                  activityName: e.target.value
                })
              }
              placeholder="Enter activity name"
              required
            />

            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              value={activityData.date}
              onChange={(e) =>
                setActivityData({
                  ...activityData,
                  date: e.target.value
                })
              }
              required
            />

            <label htmlFor="time">Time</label>
            <input
              type="time"
              id="time"
              value={activityData.time}
              onChange={(e) =>
                setActivityData({
                  ...activityData,
                  time: e.target.value
                })
              }
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={activityData.description}
              onChange={(e) =>
                setActivityData({
                  ...activityData,
                  description: e.target.value
                })
              }
              placeholder="Enter activity details"
            />

            <button type="submit">Add Activity</button>
          </form>

          <div className="activities-list">
            <h2>Saved Activities</h2>

            {activities.length > 0 ? (
              activities.map((activity) => (
                <div className="activity-card" key={activity._id}>
                  <h3>{activity.activity}</h3>

                  <p>
                    <strong>Date:</strong>{' '}
                    {activity.date?.slice(0, 10)}
                  </p>

                  <p>
                    <strong>Time:</strong> {activity.time}
                  </p>

                  <p>
                    <strong>Description:</strong>{' '}
                    {activity.description || 'No description'}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleDelete(activity._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <p>No activities added yet.</p>
            )}
          </div>
        </>
      ) : (
        <h1>Trip not found</h1>
      )}
    </div>
  );
};

export default Itinerary;
