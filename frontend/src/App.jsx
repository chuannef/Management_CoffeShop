import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MenuManagement from './components/MenuManagement';
import TableManagement from './components/TableManagement';
import BookTable from './components/BookTable';
import MyBookings from './components/MyBookings';
import AdminBookings from './components/AdminBookings';
import Reports from './components/Reports';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const ProtectedRoute = ({ children, adminOnly = false }) => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    if (adminOnly && user.role !== 'ADMIN') {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="App">
        {user && <Navbar user={user} onLogout={handleLogout} />}
        
        <Routes>
          <Route path="/login" element={
            user ? <Navigate to="/" /> : <Login setUser={setUser} />
          } />
          
          <Route path="/register" element={
            user ? <Navigate to="/" /> : <Register setUser={setUser} />
          } />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard user={user} />
            </ProtectedRoute>
          } />
          
          <Route path="/menu" element={
            <ProtectedRoute adminOnly={true}>
              <MenuManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/tables" element={
            <ProtectedRoute adminOnly={true}>
              <TableManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/book" element={
            <ProtectedRoute>
              <BookTable user={user} />
            </ProtectedRoute>
          } />
          
          <Route path="/my-bookings" element={
            <ProtectedRoute>
              <MyBookings user={user} />
            </ProtectedRoute>
          } />
          
          <Route path="/bookings" element={
            <ProtectedRoute adminOnly={true}>
              <AdminBookings />
            </ProtectedRoute>
          } />
          
          <Route path="/reports" element={
            <ProtectedRoute adminOnly={true}>
              <Reports />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
