import { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("Registration Successful!");
  };

  return (
    <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

      <h1 className="text-2xl font-bold text-center mb-6">
        Student Registration
      </h1>

      <form onSubmit={handleSubmit}>

        {/* Name */}
        <input
          type="text"
          placeholder="Enter Name"
          className="w-full border p-2 rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Course */}
        <select
          className="w-full border p-2 rounded mb-4"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          <option value="BSc CS">BSc CS</option>
          <option value="MSc IT">MSc IT</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
        </select>

        {/* Gender */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Gender</p>

          <label className="mr-4">
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={(e) => setGender(e.target.value)}
            />
            <span className="ml-2">Male</span>
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={(e) => setGender(e.target.value)}
            />
            <span className="ml-2">Female</span>
          </label>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>

      </form>

      {message && (
        <p className="text-green-600 font-bold text-center mt-4">
          {message}
        </p>
      )}

    </div>
  );
}

export default StudentForm;