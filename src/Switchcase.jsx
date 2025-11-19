// src/App.jsx
import { useState } from "react";

function Switchcase() {
  const [day, setDay] = useState("monday");

  const renderMessage = () => {
    switch (day) {
      case "monday":
        return <p>Start of the week! Time to work hard 💪</p>;
      case "friday":
        return <p>Weekend is coming 🎉</p>;
      case "saturday":
      case "sunday":
        return <p>It’s weekend! Relax 😎</p>;
      default:
        return <p>Just another weekday...</p>;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">React Switch Case Example</h1>

      <select
        value={day}
        onChange={(e) => setDay(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="monday">Monday</option>
        <option value="tuesday">Tuesday</option>
        <option value="wednesday">Wednesday</option>
        <option value="thursday">Thursday</option>
        <option value="friday">Friday</option>
        <option value="saturday">Saturday</option>
        <option value="sunday">Sunday</option>
      </select>

      <div className="mt-4 text-lg">{renderMessage()}</div>
    </div>
  );
}

export default Switchcase;
