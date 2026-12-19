import {Routes, Route, Navigate} from 'react-router';
import { LoginPage } from './pages/admin/LoginPage.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { DashboardPage } from './pages/admin/DashboardPage.jsx';
import { EventFormPage } from './pages/admin/EventFormPage.jsx';

function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<LoginPage />} />

      <Route path="/admin/dashboard" element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      } />

      <Route
        path="/admin/events/new"
        element={
          <ProtectedRoute>
            <EventFormPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/events/:eventId/edit"
        element={
          <ProtectedRoute>
            <EventFormPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/events/new"
        element={
          <ProtectedRoute>
            <EventFormPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/events/:eventId/edit"
        element={
          <ProtectedRoute>
            <EventFormPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
}

export default App;