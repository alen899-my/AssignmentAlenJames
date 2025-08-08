import React, { useEffect, useState } from 'react';
import '../styles/UserDashboard.css';
import axios from 'axios';

const UserDashboard = () => {
  const [username, setUsername] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    patient_name: '',
    age: '',
    Appointment_date: '',
  });
  const [appointmentData, setAppointmentData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    axios
      .get('http://127.0.0.1:8000/api/user/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUsername(res.data.username);
      })
      .catch((err) => {
        console.error('Error fetching user profile:', err);
      });

    axios
      .get('http://127.0.0.1:8000/api/doctors/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setDoctors(res.data);
      })
      .catch((err) => {
        console.error('Error fetching doctors:', err);
      });

    axios
      .get('http://127.0.0.1:8000/api/appointments/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setAppointmentData(res.data);
      })
      .catch((err) => {
        console.error('Error fetching appointments:', err);
      });
  }, []);

  const bookDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/appointment/create',
        {
          patient_name: formData.patient_name,
          age: formData.age,
          Appointment_date: formData.Appointment_date,
          doctor: selectedDoctor.id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('success:', response.data);
      setShowForm(false);
    } catch (err) {
      console.error('Error creating appointment:', err);
    }
  };

  return (
    <div className="userDashb">
      <h1>Welcome {username}</h1>
      <h2>User Dashboard</h2>

      <div className="allDoctors">
        <h3>Available Doctors</h3>
        <div className="doctors_Card">
          {doctors.map((doctor) => (
            <div className="doctor_card" key={doctor.id}>
              <h3>{doctor.name}</h3>
              <p>Speciality: {doctor.speciality}</p>
              <p>Department: {doctor.department}</p>
              <button className="book_btn" onClick={() => bookDoctor(doctor)}>
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="appointmnt">
          <h3>Book Appointment for {selectedDoctor.name}</h3>
          <form onSubmit={formSubmit}>
            <input
              type="text"
              name="patient_name"
              placeholder="Patient Name"
              value={formData.patient_name}
              onChange={handleChange}
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
            />
            <input
              type="date"
              name="Appointment_date"
              placeholder="Appointment Date"
              value={formData.Appointment_date}
              onChange={handleChange}
            />
            <button type="submit">Book Appointment</button>
          </form>
        </div>
      )}

      <div className="allAppointments">
        <h1>All Appointments</h1>
        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Appointment Date</th>
              <th>Doctor</th>
            </tr>
          </thead>
          <tbody>
            {appointmentData.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.patient_name}</td>
                <td>{appointment.age}</td>
                <td>
                  {new Date(appointment.Appointment_date).toLocaleDateString()}
                </td>
                <td>{appointment.doctor.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDashboard;

