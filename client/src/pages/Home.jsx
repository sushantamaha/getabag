import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await axios.get('/api/services');
      setServices(data);
    };
    fetchServices();
  }, []);

  return (
    <div className="container">
      <h1>Available Services</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {services.map((service) => (
          <div key={service._id} className="card">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <p>Price: ${service.price}</p>
            <Link to={`/book/${service._id}`} className="btn">Book Now</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
