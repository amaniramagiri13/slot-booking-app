
import { useEffect, useState } from "react";

function App() {

  const [slots, setSlots] = useState([]);

  useEffect(() => {
    setSlots([
      { id: 1, time: "10:00 AM", booked: false },
      { id: 2, time: "11:00 AM", booked: false },
      { id: 3, time: "12:00 PM", booked: false },
      { id: 4, time: "1:00 PM", booked: false }
    ]);
  }, []);

  const bookSlot = (id) => {
    const updatedSlots = slots.map(slot =>
      slot.id === id ? { ...slot, booked: true } : slot
    );
    setSlots(updatedSlots);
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