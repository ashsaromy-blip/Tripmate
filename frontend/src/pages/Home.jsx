
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../api/axios';

const Home = () => {
  const navigate = useNavigate();

  const [favourites, setFavourites] = useState([]);

  const destinations = [
    {
      destination: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
      description: 'Experience the beauty of Bali with our curated travel packages.'
    },
    {
      destination: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
      description: 'Experience the beauty of Paris with our curated travel packages.'
    },
    {
      destination: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc',
      description: 'Experience the beauty of Tokyo with our curated travel packages.'
    }
  ];

  useEffect(() => {
    const getFavourites = async () => {
      try {
        if (localStorage.getItem('token')) {
          const response = await API.get('/favourites');
          setFavourites(response.data);
        }
      } catch (error) {
        console.log('Error fetching favourites:', error);
      }
    };

    getFavourites();
  }, []);

  const handleFavourite = async (destination) => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }

    const existingFavourite = favourites.find(
      (item) => item.destination === destination.destination
    );

    try {
      if (existingFavourite) {
        await API.delete(`/favourites/${existingFavourite._id}`);

        setFavourites(
          favourites.filter(
            (item) => item._id !== existingFavourite._id
          )
        );
      } else {
        const response = await API.post('/favourites', {
          destination: destination.destination,
          image: destination.image
        });

        setFavourites([...favourites, response.data.favourite]);
      }
    } catch (error) {
      console.log('Favourite error:', error);
      alert(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div>
      <section className="hero-section">
        <h1>Explore the World, Plan Your Journey.</h1>
        <h3>Discover amazing destinations and create unforgettable memories.</h3>
        <button onClick={() => navigate('/register')}>Get Started</button>
      </section>

      <section className="destinations-section">
        <h2>Popular Destinations</h2>

        <div className="destination-cards">
          {destinations.map((destination) => {
            const isFavourite = favourites.some(
              (item) => item.destination === destination.destination
            );

            return (
              <div className="destination-card" key={destination.destination}>
                <img
                  src={destination.image}
                  alt={destination.destination}
                />

                <button
                  className="favourite-btn"
                  type="button"
                  onClick={() => handleFavourite(destination)}
                >
                  {isFavourite ? '❤️' : '🤍'}
                </button>

                <h3>{destination.destination}</h3>
                <p>{destination.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="features-section">
        <h2>Why choose Tripmate?</h2>
        <section className="features-container">
          <div className="feature-card">
            <h6>Easy Trip planning</h6>
          </div>
          <div className="feature-card">
            <h6>Discover amazing places</h6>
          </div>
          <div className="feature-card">
            <h6>Manage your Travel budget</h6>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Home;
