import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const StaffDashboard = () => {
  // Ideally we would have an endpoint for 'my assigned jobs'
  // For now, we reuse getBookingById or a filtered list if implemented
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Placeholder: Fetch tasks assigned to this staff
    // In a real app, we'd have /api/bookings/assigned
    console.log("Fetching tasks for staff");
  }, [user]);

  return (
    <div className="container">
      <h1>Staff Dashboard</h1>
      <div className="card">
        <h2>Assigned Jobs</h2>
        <p>No jobs assigned yet.</p>
      </div>
    </div>
  );
};

export default StaffDashboard;
