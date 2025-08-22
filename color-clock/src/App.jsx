import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

export default function App() {
  const [now, setNow] = useState(new Date());

  // update every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // format date + time
  const dateStr = format(now, "EEEE, MMMM d, yyyy");
  const timeStr = format(now, "hh:mm:ss a");

  // color changes based on current seconds
  const hue = now.getSeconds() * 6; // 0..354 degrees
  const bg = `linear-gradient(135deg, hsl(${hue}, 70%, 55%), hsl(${(hue + 60) % 360}, 70%, 55%))`;

  return (
    <div className="app" style={{ background: bg }}>
      <div className="clock">
        <h1>Dynamic Color Clock</h1>
        <p className="date">{dateStr}</p>
        <p className="time">{timeStr}</p>
      </div>
    </div>
  );
}