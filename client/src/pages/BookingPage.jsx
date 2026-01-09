import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [service, setService] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchService = async () => {
      try {
        const { data } = await axios.get(`/api/services/${id}`);
        setService(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchService();
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.post(
        '/api/bookings',
        {
          serviceId: id,
          date,
          time,
          address,
          city,
          notes,
          totalPrice: service.price, // Simple logic
        },
        config
      );

      navigate('/my-bookings');
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  if (!service) return <div>Loading...</div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '20px auto' }}>
        <h1>Book Service: {service.name}</h1>
        <p>Price: ${service.price}</p>
        
        <form onSubmit={submitHandler}>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)} required>
              <option value="">Select City</option>
              {service.locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>
          <button type="submit" className="btn">Confirm Booking</button>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
