import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import RequestService from './pages/RequestService';
import Dashboard from './pages/Dashboard';
import TrackingPage from './pages/TrackingPage';
import PaymentPage from './pages/PaymentPage';
import LoginForm from './components/LoginForm';
import ProtectedRoute from './components/ProtectedRoute';
import { ServiceProvider } from './contexts/ServiceContext';
import { AuthProvider } from './contexts/AuthContext';

function AppContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/request" element={<RequestService />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tracking/:requestId" element={<TrackingPage />} />
        <Route path="/payment/:requestId" element={<PaymentPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ServiceProvider>
          <AppContent />
        </ServiceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}