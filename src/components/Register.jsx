import  { useState } from 'react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [gender, setGender] = useState('');
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState('General Staff');

  const hobbiesList = ['Music', 'Movies', 'Plastic Model'];
  const rolesList = ['General Staff', 'Developer', 'System Analyst'];

  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) =>
        prev.filter((item) => {
          if (item === targetValue) return false;
          else return true;
        })
      );
    } else {
      setHobbies((prev) => {
        return [...prev, targetValue];
      });
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h3>Registration Form</h3>
      <div style={{ marginBottom: '10px' }}>
        <label>Username: </label>
        <input 
          type="text" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Firstname: </label>
        <input 
          type="text" 
          value={firstname} 
          onChange={(e) => setFirstname(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Lastname: </label>
        <input 
          type="text" 
          value={lastname} 
          onChange={(e) => setLastname(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Gender: </label><br />
        <label><input type="radio" name="gender" value="Male" onChange={(e) => setGender(e.target.value)} /> Male</label><br />
        <label><input type="radio" name="gender" value="Female" onChange={(e) => setGender(e.target.value)} /> Female</label><br />
        <label><input type="radio" name="gender" value="Other" onChange={(e) => setGender(e.target.value)} /> Other</label>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Hobbies: </label><br />
        {hobbiesList.map((hobby) => (
          <label key={hobby} style={{ display: 'block' }}>
            <input 
              type="checkbox" 
              value={hobby} 
              onChange={onHobbiesToggle} 
            /> {hobby}
          </label>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          {rolesList.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <hr style={{ border: '0.5px solid red', margin: '20px 0' }} />

      <div style={{ color: 'red' }}>
        <p>Username: {username}</p>
        <p>Firstname: {firstname}</p>
        <p>Lastname: {lastname}</p>
        <p>Gender: {gender}</p>
        <p>Hobbies: {hobbies.join(', ')}</p>
        <p>Role: {role}</p>
      </div>
    </div>
  );
}