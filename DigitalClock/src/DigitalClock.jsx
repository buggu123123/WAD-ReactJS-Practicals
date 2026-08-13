import { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white text-black p-8 rounded-xl shadow-lg text-center w-96">
      <h2 className="text-2xl font-bold mb-6">
        Digital Clock
      </h2>

      <p className="text-5xl font-bold text-blue-600">
        {time.toLocaleTimeString()}
      </p>
    </div>
  );
}

export default DigitalClock;