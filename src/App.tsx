import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout'; // Import AdminLayout
import AuthenticatedRoute from './components/AuthenticatedRoute'; // Import AuthenticatedRoute
import Home from './pages/Home';
import Experiences from './pages/Experiences';
import ExperienceDetail from './pages/ExperienceDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardOverview from './pages/DashboardOverview'; // Import DashboardOverview
import GroupManagement from './pages/GroupManagement';     // Import GroupManagement
import SessionManagement from './pages/SessionManagement'; // Import SessionManagement
import ContentAccess from './pages/ContentAccess';         // Import ContentAccess
import './styles/index.css';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="experiences/:id" element={<ExperienceDetail />} />
          <Route path="about" element={<div>About Page</div>} />
          <Route path="how-it-works" element={<div>How It Works Page</div>} />
          <Route path="solutions" element={<div>Solutions Page</div>} />
          <Route path="solutions/corporate" element={<div>Corporate Solutions</div>} />
          <Route path="solutions/church" element={<div>Church Solutions</div>} />
          <Route path="solutions/large-groups" element={<div>Large Groups Solutions</div>} />
          <Route path="pricing" element={<div>Pricing Page</div>} />
          <Route path="testimonials" element={<div>Testimonials Page</div>} />
          <Route path="resources" element={<div>Resources Page</div>} />
          <Route path="contact" element={<div>Contact Page</div>} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Authenticated Admin Routes */}
        <Route path="/dashboard" element={<AuthenticatedRoute requiredRole="tenantAdmin" />}>
          <Route element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="groups" element={<GroupManagement />} />
            <Route path="sessions" element={<SessionManagement />} />
            <Route path="content" element={<ContentAccess />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;