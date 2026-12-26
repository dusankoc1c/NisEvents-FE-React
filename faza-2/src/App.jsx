import {Routes, Route, Navigate} from 'react-router';
import { LoginPage } from './pages/admin/LoginPage.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { DashboardPage } from './pages/admin/DashboardPage.jsx';
import { EventFormPage } from './pages/admin/EventFormPage.jsx';
import { VenuesPage } from './pages/admin/VenuesPage.jsx';
import { PublicLayout } from './components/PublicLayout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { EventDetailsPage } from './pages/EventDetailsPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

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

      <Route
        path="/admin/venues"
        element={
          <ProtectedRoute>
            <VenuesPage />
          </ProtectedRoute>
        }
      />
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/events/:eventId" element={<EventDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;