import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import type { JSX } from 'react';
import AdminPage from './pages/AdminPage';

function RequireAdmin({ children }: { children: JSX.Element }) {
  const role = localStorage.getItem('role');
  if (role !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function RequireAuth({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={ <RequireAuth><DashboardPage /></RequireAuth>}/>
        <Route path="/profile" element={ <RequireAuth><ProfilePage /></RequireAuth>}/>
        <Route path="/admin" element={ <RequireAuth><RequireAdmin><AdminPage /></RequireAdmin></RequireAuth>}/>
      </Routes>
    </Router>
  );
}

export default App;
