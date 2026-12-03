
import { useState } from "react";

function SpaceBooking() {
  const [form, setForm] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
    purpose: "",
    attendees: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage("Booking form submitted successfully! Backend integration coming soon.");

    console.log("Booking details:", form);
  };

  return (
    <div className="booking-container">
      <h2>Book a Library Space</h2>
      <p>Complete the form below to request a space booking.</p>

      {message && <p className="booking-success">{message}</p>}

      <form className="booking-form" onSubmit={handleSubmit}>
        <label htmlFor="space">Select Space</label>
        <select
          id="space"
          name="space"
          value={form.space}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="Study Room">Study Room</option>
          <option value="Discussion Room">Discussion Room</option>
          <option value="Computer Lab">Computer Lab</option>
          <option value="Meeting Room">Meeting Room</option>
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <label htmlFor="startTime">Start Time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End Time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="attendees">Number of Attendees</label>
        <input
          id="attendees"
          type="number"
          name="attendees"
          min="1"
          value={form.attendees}
          onChange={handleChange}
          placeholder="Enter number of attendees"
          required
        />

        <label htmlFor="purpose">Purpose of Booking</label>
        <textarea
          id="purpose"
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          placeholder="Explain why you need this space..."
          rows="4"
          required
        />

        <button type="submit">Submit Booking Request</button>
      </form>
    </div>
  );
}

export default SpaceBooking;
