import React, { useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <div className="bg-blue-100 h-screen text-gray-800 flex justify-center items-center flex-col">
        <h1 className="font-bold">Counter App</h1>
        <p className="text-4xl">{counter}</p>
        <div>
          <button
            onClick={() => {
              setCounter(counter + 1);
            }}
            className="bg-blue-500 px-3 m-2"
          >
            +
          </button>
          <button
            onClick={() => {
              setCounter(counter - 1);
            }}
            className="bg-blue-500 px-3"
          >
            -
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
