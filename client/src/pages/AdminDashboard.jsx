import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const { user } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    locations: '', // comma separated for input
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchServices = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/services/admin', config);
      setServices(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchBookings = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/bookings', config);
      setBookings(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/users', config);
      setUsersList(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchServices();
    fetchBookings();
    fetchUsers();
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    const serviceData = {
      ...formData,
      locations: formData.locations.split(',').map(l => l.trim()),
    };

    try {
      if (isEditing) {
        await axios.put(`/api/services/${editId}`, serviceData, config);
      } else {
        await axios.post('/api/services', serviceData, config);
      }
      setFormData({ name: '', description: '', price: '', category: '', locations: '' });
      setIsEditing(false);
      setEditId(null);
      fetchServices();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleEdit = (service) => {
    setFormData({
      name: service.name,
      description: service.description,
      price: service.price,
      category: service.category,
      locations: service.locations.join(', '),
    });
    setIsEditing(true);
    setEditId(service._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/services/${id}`, config);
        fetchServices();
      } catch (error) {
        alert(error.response?.data?.message || error.message);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '', price: '', category: '', locations: '' });
    setIsEditing(false);
    setEditId(null);
  };

  const handleBookingUpdate = async (id, status, staffId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/bookings/${id}/status`, { status, staffId }, config);
      fetchBookings();
    } catch (error) {
        alert(error.response?.data?.message || error.message);
    }
  };

  const staffMembers = usersList.filter(u => u.role === 'staff');

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      
      <div className="card">
        <h2>{isEditing ? 'Edit Service' : 'Add New Service'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Service Name</label>
            <input name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Price</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input name="category" value={formData.category} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Locations (comma separated)</label>
            <input name="locations" value={formData.locations} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn">{isEditing ? 'Update Service' : 'Create Service'}</button>
          {isEditing && <button type="button" onClick={handleCancel} className="btn" style={{marginLeft: '10px', background: '#ccc'}}>Cancel</button>}
        </form>
      </div>

      <div className="card">
        <h2>Services Management</h2>
        {services.length === 0 ? <p>No services found.</p> : (
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{textAlign: 'left'}}>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map(service => (
                <tr key={service._id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '10px 0'}}>{service.name}</td>
                  <td>${service.price}</td>
                  <td>{service.category}</td>
                  <td>
                    <button onClick={() => handleEdit(service)} className="btn" style={{marginRight: '5px', padding: '5px 10px', fontSize: '14px'}}>Edit</button>
                    <button onClick={() => handleDelete(service._id)} className="btn" style={{background: 'red', padding: '5px 10px', fontSize: '14px'}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>All Bookings</h2>
        {bookings.length === 0 ? <p>No bookings found.</p> : (
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{textAlign: 'left'}}>
              <th>ID</th>
              <th>User</th>
              <th>Service</th>
              <th>Status</th>
              <th>Assigned Staff</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking._id} style={{borderBottom: '1px solid #eee'}}>
                <td style={{padding: '10px 0'}}>{booking._id.substring(0, 8)}...</td>
                <td>{booking.user?.name}</td>
                <td>{booking.service?.name}</td>
                <td>
                    <span style={{
                        padding: '5px', borderRadius: '4px',
                        background: booking.status === 'completed' ? 'green' : booking.status === 'pending' ? 'orange' : '#ddd',
                        color: booking.status === 'completed' ? 'white' : 'black'
                    }}>
                        {booking.status}
                    </span>
                </td>
                <td>
                    <select 
                        value={booking.staff || ''} 
                        onChange={(e) => handleBookingUpdate(booking._id, booking.status, e.target.value)}
                        style={{padding: '5px'}}
                    >
                        <option value="">Select Staff</option>
                        {staffMembers.map(staff => (
                            <option key={staff._id} value={staff._id}>{staff.name}</option>
                        ))}
                    </select>
                </td>
                <td>
                    <select 
                        value={booking.status} 
                        onChange={(e) => handleBookingUpdate(booking._id, e.target.value, booking.staff)}
                        style={{padding: '5px'}}
                    >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
