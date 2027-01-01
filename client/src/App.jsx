import { Navigate, Route, Routes } from 'react-router';
import AdminHome from './pages/AdminHome.jsx';
import LoginPage from './pages/LoginPage.jsx';
import StaffHome from './pages/StaffHome.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminHome />} />
      <Route path="/staff" element={<StaffHome />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}