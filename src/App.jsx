import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './components/UserRegistration';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
      </Routes>
    </Router>
  );
}