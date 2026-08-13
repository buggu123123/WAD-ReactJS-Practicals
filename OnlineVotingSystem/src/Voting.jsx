import { useState } from "react";

function Voting() {
  const [votes, setVotes] = useState({
    Rahul: 0,
    Priya: 0,
    Amit: 0,
  });

  const vote = (candidate) => {
    setVotes({
      ...votes,
      [candidate]: votes[candidate] + 1,
    });
  };

  return (
    <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

      <h1 className="text-3xl font-bold text-center mb-8">
        Online Voting System
      </h1>

      {/* Rahul */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-bold">Rahul</h2>
          <p>Votes: {votes.Rahul}</p>
        </div>

        <button
          onClick={() => vote("Rahul")}
          className="bg-gray-700 text-white px-5 py-2 rounded"
        >
          Vote
        </button>
      </div>

      {/* Priya */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-bold">Priya</h2>
          <p>Votes: {votes.Priya}</p>
        </div>

        <button
          onClick={() => vote("Priya")}
          className="bg-gray-700 text-white px-5 py-2 rounded"
        >
          Vote
        </button>
      </div>

      {/* Amit */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold">Amit</h2>
          <p>Votes: {votes.Amit}</p>
        </div>

        <button
          onClick={() => vote("Amit")}
          className="bg-gray-700 text-white px-5 py-2 rounded"
        >
          Vote
        </button>
      </div>

    </div>
  );
}

export default Voting;