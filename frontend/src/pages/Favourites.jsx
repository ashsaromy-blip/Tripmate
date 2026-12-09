
import './Favourites.css';
import { useState, useEffect } from 'react';
import API from '../api/axios';

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const getFavourites = async () => {
      try {
        const response = await API.get('/favourites');
        setFavourites(response.data);
      } catch (error) {
        console.log('Error fetching favourites:', error);
      }
    };

    getFavourites();
  }, []);

  const removeFavourite = async (id) => {
    try {
      await API.delete(`/favourites/${id}`);

      setFavourites(
        favourites.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log('Error removing favourite:', error);
      alert(error.response?.data?.message || 'Failed to remove favourite');
    }
  };

  return (
    <div className="favourites-container">
      <h1>My Favourite Destinations ❤️</h1>

      {favourites.length > 0 ? (
        <div className="favourites-grid">
          {favourites.map((item) => (
            <div className="favourite-card" key={item._id}>
              <img src={item.image} alt={item.destination} />

              <h3>{item.destination}</h3>

              <button onClick={() => removeFavourite(item._id)}>
                Remove Favourite
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>You haven't added any favourite destinations yet.</p>
      )}
    </div>
  );
};

export default Favourites;
