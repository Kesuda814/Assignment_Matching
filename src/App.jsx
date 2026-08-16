import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MemoryGame from './components/MemoryGame';

export default function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", textAlign: "center", background: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "20px" }}>Memory Game</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MemoryGame />} />
      </Routes>
    </Router>
  );
}
