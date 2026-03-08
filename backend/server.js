const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let slots = [
  { id: 1, time: "10:00 AM", booked: false },
  { id: 2, time: "11:00 AM", booked: false },
  { id: 3, time: "12:00 PM", booked: false },
  { id: 4, time: "1:00 PM", booked: false }
];

app.get("/slots", (req, res) => {
  res.json(slots);
});

app.post("/book/:id", (req, res) => {

  const id = parseInt(req.params.id);

  slots = slots.map(slot =>
    slot.id === id ? { ...slot, booked: true } : slot
  );

  res.json({ message: "Slot booked successfully" });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});