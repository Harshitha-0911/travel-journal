import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Register from './Register';
import CreateEntry from './CreateEntry';
import ViewEntries from './ViewEntries';
import EditEntry from './EditEntry';
import HomePage from './HomePage';
import ProtectedRoute from './ProtectedRoute';
import Header from './Header';
import Footer from './Footer';
import axios from 'axios';
import AdminDashboard from './AdminDashboard';
import AdminSummary from './AdminSummary';
import ContactForm from './ContactForm';
import AdminContacts from './AdminContacts';
import UserDashboard from './UserDashboard';
import AdminHomePage from './AdminHomePage';

axios.defaults.withCredentials = true;

function App() {
  return (
    <Router>
      <div>
        <Header />

        <Routes>
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/admin-summary" element={<AdminSummary />} />
          <Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard></AdminDashboard></ProtectedRoute>} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/admin-contacts" element={<AdminContacts />} />
          <Route path="/adminhome" element={<AdminHomePage/>} />

          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreateEntry />
              </ProtectedRoute>
            }
          />
          <Route
            path="/view"
            element={
              <ProtectedRoute>
                <ViewEntries />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute>
                <EditEntry />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
