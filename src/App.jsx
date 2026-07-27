import { Routes, Route, Link } from 'react-router-dom';
import Profile from './components/Profile';
import Register from './components/Register';
import List from './components/List';
import Count from './Count'; 

function App() {
  return (
    <div>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Profile</Link> |{' '}
        <Link to="/register">Register</Link> |{' '}
        <Link to="/list">List</Link> |{' '}
        <Link to="/count">Count</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Profile />} />
        <Route path='/register' element={<Register />} />
        <Route path='/list' element={<List />} />
        <Route path='/count' element={<Count />} />
      </Routes>
    </div>
  );
}

export default App;