import { useState } from "react";
import DigitalClock from "./DigitalClock";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center ${
        dark ? "bg-gray-900" : "bg-gray-100"
      }`}
    >

      <DigitalClock />

      <button
        onClick={() => setDark(!dark)}
        className={`mt-5 px-6 py-2 rounded text-white ${
          dark ? "bg-yellow-500" : "bg-gray-800"
        }`}
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

    </div>
  );
}

export default App;