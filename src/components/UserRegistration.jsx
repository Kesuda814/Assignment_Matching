import { useState, useEffect } from "react";

const hobbiesList = [
  { value: "music", name: "Music" },
  { value: "movie", name: "Movies" },
  { value: "plastic-model", name: "Plastic Model" },
];

const genders = [
  { value: "male", name: "Male" },
  { value: "female", name: "Female" },
  { value: "others", name: "Others" },
];

const departmentData = {
  Accounting: ["Accountant", "Senior Accountant", "Payroll Officer"],
  IT: ["Software Engineer", "System Analyst", "DevOps Engineer"],
  HR: ["Recruiter", "HR Manager", "HR Assistant"]
};

export default function UserRegistration() {
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    gender: "",
    department: "",
    jobPosition: "",
  });

  const [hobbies, setHobbies] = useState([]);
  const [submittedData, setSubmittedData] = useState(null);
  
  // State for available jobs powered by useEffect
  const [availableJobs, setAvailableJobs] = useState([]);

  // useEffect concept from your slides: runs whenever formData.department changes
  useEffect(() => {
    if (formData.department) {
      setAvailableJobs(departmentData[formData.department] || []);
      // Reset job position when department changes
      setFormData((prev) => ({ ...prev, jobPosition: "" }));
    } else {
      setAvailableJobs([]);
    }
  }, [formData.department]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleHobbiesToggle(e) {
    const value = e.target.value;
    if (e.target.checked) {
      setHobbies((prev) => [...prev, value]);
    } else {
      setHobbies((prev) => prev.filter((item) => item !== value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData({
      ...formData,
      hobbies: [...hobbies]
    });
  }

  function handleReset() {
    setFormData({
      username: "",
      firstname: "",
      lastname: "",
      gender: "",
      department: "",
      jobPosition: "",
    });
    setHobbies([]);
    setSubmittedData(null);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h2>User Registration</h2>
      <hr />
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="firstname">Firstname: </label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="lastname">Lastname: </label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Gender: </label>
          {genders.map((g) => (
            <label key={g.value} style={{ marginRight: "10px" }}>
              <input
                type="radio"
                name="gender"
                value={g.value}
                checked={formData.gender === g.value}
                onChange={handleChange}
              />{" "}
              {g.name}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Hobbies: </label>
          {hobbiesList.map((h) => (
            <label key={h.value} style={{ marginRight: "10px" }}>
              <input
                type="checkbox"
                value={h.value}
                checked={hobbies.includes(h.value)}
                onChange={handleHobbiesToggle}
              />{" "}
              {h.name}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="department">Department: </label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">-- Select Department --</option>
            {Object.keys(departmentData).map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="jobPosition">Job Position: </label>
          <select
            id="jobPosition"
            name="jobPosition"
            value={formData.jobPosition}
            onChange={handleChange}
            disabled={!formData.department}
          >
            <option value="">-- Select Job Position --</option>
            {availableJobs.map((job) => (
              <option key={job} value={job}>
                {job}
              </option>
            ))}
          </select>
        </div>

        <div>
          <button type="button" onClick={handleReset} style={{ marginRight: "10px" }}>
            Reset
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {submittedData && (
        <>
          <hr style={{ margin: "20px 0" }} />
          <div>
            <p><strong>Username:</strong> {submittedData.username}</p>
            <p><strong>Firstname:</strong> {submittedData.firstname}</p>
            <p><strong>Lastname:</strong> {submittedData.lastname}</p>
            <p><strong>Hobbies:</strong> {submittedData.hobbies.join(",")}</p>
            <p><strong>Gender:</strong> {submittedData.gender}</p>
            <p><strong>Job:</strong> {submittedData.jobPosition}</p>
          </div>
        </>
      )}
    </div>
  );
}