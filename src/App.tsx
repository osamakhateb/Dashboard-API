import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Auth/Signup';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import AddItem from './pages/AddItem/AddItem';
import EditItem from './pages/EditItem/EditItem';
import DeleteConfirm from './pages/DeleteConfirm/DeleteConfirm';
import ProductShow from './components/ProductShow/ProductShow';

function App() {
  return (
    <Container fluid className="bg-light min-vh-100 p-0">
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/edit-item/:id" element={<EditItem />} />
          <Route path="/delete-confirm/:id" element={<DeleteConfirm />} />

          <Route path="/product/:id" element={<ProductShow />} />
        </Routes>
      </Router>
    </Container>
  );
}

export default App;