
import { useEffect, useState } from "react";

function App() {

  const [slots, setSlots] = useState([]);

  // get slots from backend
  useEffect(() => {
    fetch("http://localhost:5000/slots")
      .then(res => res.json())
      .then(data => setSlots(data));
  }, []);

  const bookSlot = (id) => {

    fetch(`http://localhost:5000/book/${id}`, {
      method: "POST"
    })
    .then(res => res.json())
    .then(() => {

      const updatedSlots = slots.map(slot =>
        slot.id === id ? { ...slot, booked: true } : slot
      );

      setSlots(updatedSlots);

    });

  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Slot Booking App</h1>

      {slots.map(slot => (

        <div key={slot.id} style={{ margin: "10px" }}>

          <span style={{ fontSize: "20px" }}>
            {slot.time}
          </span>

          {slot.booked ? (
            <span style={{ color: "red", marginLeft: "10px" }}>
              Booked
            </span>
          ) : (
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => bookSlot(slot.id)}
            >
              Book
            </button>
          )}

        </div>

      ))}

    </div>
  );
}

export default App;