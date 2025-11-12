import React from "react";
import { useState } from "react";

function App() {
  const [heading, setHeading] = useState("");
  const [desc, setDesc] = useState("");
  const [note, setNote] = useState([]);

  let prevDef = (e) => {
    e.preventDefault();
    setDesc("");
    setHeading("");
    let copyNote = [...note];
    copyNote.push({ heading, desc });
    setNote(copyNote)
  };

  let AddedHead = (e) => {
    setHeading(e.target.value);
  };

  let AddDesc = (e) => {
    setDesc(e.target.value);
  };

  let del = (idx)=>{
    const copyTask = [...note]
    copyTask.splice(idx,1)
    setNote(copyTask)
    
  }

  return (
    <div className="flex flex-col md:flex-row h-auto min-h-screen">
      <form
        onSubmit={prevDef}
        className="bg-purple-200 m-5 p-10 w-full md:w-1/2 flex flex-col items-center rounded-2xl shadow-lg "
      >
        <h1 className="text-3xl font-semibold text-purple-700 mb-5">
          Add Notes
        </h1>

        <input
          onChange={AddedHead}
          className="bg-gray-50 m-3 w-full rounded-lg p-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
          type="text"
          placeholder="Title"
          value={heading}
        />

        <textarea
          onChange={AddDesc}
          value={desc}
          className="bg-gray-50 m-3 w-full rounded-lg p-3 border border-gray-300 h-40 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          placeholder="Write your note..."
        ></textarea>
        <button className="bg-purple-500 text-white w-40 py-2 mt-5 rounded-full hover:bg-purple-600 transition-all duration-300 shadow-md">
          Add Note
        </button>
      </form>
<div  className="space-y-4 gap-5">
      {note.map(function(iteams,idx){
        return(
          
            <div key={idx} className="bg-white rounded-lg p-4 shadow-md">
              <h2 className="font-bold text-lg">{iteams.heading}</h2>
              <p className="text-gray-600">{iteams.desc}</p>
              <button onClick={del} className="bg-red-400 rounded-full text-xs cursor-pointer pointer-coarse:cursor-auto">Delete</button>
            </div>
          
        )
      })}
      </div>
    </div>
  );
}

export default App;
