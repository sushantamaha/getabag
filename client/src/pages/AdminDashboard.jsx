import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const servicesData = await axios.get('/api/services/admin', config);
        setServices(servicesData.data);
        const bookingsData = await axios.get('/api/bookings', config);
        setBookings(bookingsData.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [user]);

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      
      <div className="card">
        <h2>Services Management</h2>
        {/* Add Service Button would go here */}
        <ul>
          {services.map(service => (
            <li key={service._id}>{service.name} - ${service.price} ({service.isActive ? 'Active' : 'Inactive'})</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>All Bookings</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Service</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking._id}>
                <td>{booking._id}</td>
                <td>{booking.user?.name}</td>
                <td>{booking.service?.name}</td>
                <td>{booking.status}</td>
                <td>
                  <button className="btn">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
