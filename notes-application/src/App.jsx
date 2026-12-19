import React, { useState } from "react";
import { X } from "lucide-react";
const App = () => {
  const [heading, setHeading] = useState("");
  const [note, setNote] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task]; //copy of task array initially task is empty

    copyTask.push({ heading, note }); // push/add note into copyTask array

    setTask(copyTask); //replace copyTask array with original Task Array

    console.log(task);

    setHeading("");
    setNote("");
  };

  //Delete a note
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  return (
    <div className="bg-black text-white lg:flex h-screen">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col gap-4 p-10 items-start lg:w-1/2"
      >
        <h1 className="font-extrabold text-2xl">Add Notes</h1>
        {/* Note Heading Input */}
        <input
          type="text"
          placeholder="Notes Heading"
          className="px-5 py-2 border-2 rounded w-full outline-none"
          value={heading}
          onChange={(e) => {
            setHeading(e.target.value);
          }}
        />
        {/* Note Detail Input */}
        <textarea
          type="text"
          className="px-5 py-2 border-2 rounded w-full outline-none h-32"
          placeholder="Notes Details"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
          }}
        />
        <button className="bg-white text-black px-5 py-2 rounded w-full outline-none">
          Add Note
        </button>
      </form>

      <div className="lg:w-1/2 p-10">
        <h1 className="font-extrabold text-2xl">Recent Notes</h1>
        <div className="flex flex-wrap mt-6 h-[90%] overflow-auto gap-6 m-5">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="relative h-52 w-40 rounded-xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
              >
                <h2 className="absolute text-black top-5 right-5 bg-red-500 rounded-full text-white">
                  <X
                    onClick={() => {
                      deleteNote(idx);
                    }}
                  />
                </h2>
                <h1 className="text-black px-4 py-4 mt-5 text-xl font-bold leading-tight">
                  {elem.heading}
                </h1>
                <p className="px-4 mt-2 leading-tight font-medium text-gray-500">
                  {elem.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
