function Welcome({ username }) {
  return (
    <div className="bg-white w-96 p-8 rounded-xl shadow-lg text-center">

      <h1 className="text-3xl font-bold text-green-600 mb-4">
        Login Successful!
      </h1>

      <h2 className="text-2xl font-bold">
        Welcome, {username}
      </h2>

      <p className="text-gray-600 mt-3">
        You have successfully logged in.
      </p>

    </div>
  );
}

export default Welcome;