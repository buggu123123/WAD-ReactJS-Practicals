import { useState } from "react";

function Login({ setLoggedIn, setUsername }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (name === "admin" && password === "1234") {
      setUsername(name);
      setLoggedIn(true);
    } else {
      setMessage("Invalid Username or Password");
    }
  };

  return (
    <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

      <h1 className="text-2xl font-bold text-center mb-6">
        Simple Login System
      </h1>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-2 rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Login
        </button>

      </form>

      {message && (
        <p className="text-red-600 text-center mt-4">
          {message}
        </p>
      )}

    </div>
  );
}

export default Login;