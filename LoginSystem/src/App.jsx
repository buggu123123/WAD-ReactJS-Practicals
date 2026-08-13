import { useState } from "react";
import Login from "./Login";
import Welcome from "./Welcome";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      {loggedIn ? (
        <Welcome username={username} />
      ) : (
        <Login
          setLoggedIn={setLoggedIn}
          setUsername={setUsername}
        />
      )}

    </div>
  );
}

export default App;