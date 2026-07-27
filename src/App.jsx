import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import UserRegistration from './components/UserRegistration';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserRegistration />} />
      </Routes>
    </Router>
  );
}