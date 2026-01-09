import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';
import BookingPage from './pages/BookingPage';
import MyBookings from './pages/MyBookings';
import { useContext } from 'react';
import AuthContext from './context/AuthContext';

// Protected Route Component
const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

// Navbar Component (Inline for simplicity)
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ background: '#333', color: '#fff', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <a href="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '20px' }}>Home Services</a>
      </div>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: '15px' }}>Welcome, {user.name}</span>
            {user.role === 'admin' && <a href="/admin" style={{ color: '#fff', marginRight: '15px' }}>Admin</a>}
            {user.role === 'staff' && <a href="/staff" style={{ color: '#fff', marginRight: '15px' }}>Staff</a>}
            <a href="/my-bookings" style={{ color: '#fff', marginRight: '15px' }}>My Bookings</a>
            <button onClick={logout} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Logout</button>
          </>
        ) : (
          <>
            <a href="/login" style={{ color: '#fff', marginRight: '15px' }}>Login</a>
            <a href="/register" style={{ color: '#fff' }}>Register</a>
          </>
        )}
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/admin" element={
              <PrivateRoute roles={['admin']}>
                <AdminDashboard />
              </PrivateRoute>
            } />
            
            <Route path="/staff" element={
              <PrivateRoute roles={['staff', 'admin']}>
                <StaffDashboard />
              </PrivateRoute>
            } />
            
            <Route path="/book/:id" element={
              <PrivateRoute roles={['user', 'admin', 'staff']}>
                <BookingPage />
              </PrivateRoute>
            } />

            <Route path="/my-bookings" element={
              <PrivateRoute roles={['user', 'admin', 'staff']}>
                <MyBookings />
              </PrivateRoute>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
