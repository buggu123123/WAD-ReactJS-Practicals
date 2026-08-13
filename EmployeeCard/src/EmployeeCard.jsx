function EmployeeCard({ img, name, id, dep, pos, phone, email }) {
  return (
    <div className="w-80 text-center p-10 bg-white shadow-2xl rounded-2xl">
      <img
        src={img}
        className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-500"
      />

      <h2 className="mt-4 text-2xl font-bold text-gray-800">
        {name}
      </h2>

      <div className="mt-4 space-y-2 text-gray-600 text-center">

         <p>
          <span className="font-semibold text-gray-800"></span>{" "}
          {pos}
        </p>

        <hr className="my-4 border-black-300" />

        <p>
          <span className="font-semibold text-gray-800">ID:</span>{" "}
          {id}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Department:</span>{" "}
          {dep}
        </p>

        <p>
          <span className="font-semibold text-gray-800">Phone:</span>{" "}
          {phone}
        </p>

        <p className="break-all">
          <span className="font-semibold text-gray-800">Email:</span>{" "}
          {email}
        </p>
      </div>
    </div>
  );
}

export default EmployeeCard;