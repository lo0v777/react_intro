import { useState, useEffect } from "react";
import logo from "../../assets/images/1.png";
import "./Header.css";

export default function Header() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearInterval(interval);
      console.log("clening ...");
    };
  }, []);

  return (
    <header>
      <img src={logo} alt="logo" />
      <h3> React Project </h3>
      <span className="time">Время сейчас: {now.toLocaleTimeString()}</span>
    </header>
  );
}
