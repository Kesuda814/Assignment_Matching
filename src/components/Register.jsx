import  { useState } from 'react';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    firstname: '',
    lastname: '',
    gender: '',
    role: 'General staff'
  });

  const [hobbies, setHobbies] = useState([]);

  // Arrays for options as suggested by instructions
  const genders = ['Male', 'Female', 'Others'];
  const hobbyOptions = ['Music', 'Movies', 'Plastic Model'];
  const roles = ['General staff', 'Developer', 'System Analyst'];

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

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
      setHobbies((prev) => [...prev, targetValue]);
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Registration Form</h2>
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>Username: </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Firstname: </label>
          <input
            type="text"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Lastname: </label>
          <input
            type="text"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Gender: </label><br />
          {genders.map((g) => (
            <label key={g} style={{ marginRight: '10px' }}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={formData.gender === g}
                onChange={handleChange}
              />{' '}
              {g}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Hobbies: </label><br />
          {hobbyOptions.map((h) => (
            <label key={h} style={{ marginRight: '10px' }}>
              <input
                type="checkbox"
                value={h}
                checked={hobbies.includes(h)}
                onChange={onHobbiesToggle}
              />{' '}
              {h}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Apply Role: </label>
          <select name="role" value={formData.role} onChange={handleChange}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </form>

      <hr style={{ border: '0.5px solid #ccc', margin: '20px 0' }} />

      <div>
        <h3>Live Data Reflection:</h3>
        <p><strong>Username:</strong> {formData.username}</p>
        <p><strong>Firstname:</strong> {formData.firstname}</p>
        <p><strong>Lastname:</strong> {formData.lastname}</p>
        <p><strong>Gender:</strong> {formData.gender}</p>
        <p><strong>Hobbies:</strong> {hobbies.join(', ')}</p>
        <p><strong>Role:</strong> {formData.role}</p>
      </div>
    </div>
  );
}