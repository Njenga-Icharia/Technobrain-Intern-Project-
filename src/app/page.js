"use client"; // Tells Next.js this page can be interactive

import { useState } from "react";

export default function Home() {
  // REACT STATE: Local memory holding our dashboard data
  const [tasks, setTasks] = useState([
    { id: 1, title: "Initialize Next.js Engine", status: "Completed" },
    { id: 2, title: "Configure Tailwind Styling", status: "In Progress" },
    { id: 3, title: "Integrate Tiptap Framework", status: "Pending" }
  ]);
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    if (!input) return;
    setTasks([...tasks, { id: Date.now(), title: input, status: "Pending" }]);
    setInput(""); // Clear input box automatically
  };

  return (
    // TAILWIND CSS CLASSES: Styles the whole page layout inline
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl mt-12">
        
        {/* Header Section */}
        <div className="border-b border-slate-800 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-indigo-400">Techno Brain Onboarding Hub</h1>
          <p className="text-xs text-slate-400">JKUAT 3rd Year Attachment Taskboard</p>
        </div>

        {/* Input Interactive Form */}
        <div className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)} // Updates variable as you type
            placeholder="Type a new sprint feature..." 
            className="flex-1 p-3 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 text-sm"
          />
          <button 
            onClick={handleAddTask}
            className="bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl font-medium text-sm transition-transform active:scale-95"
          >
            Deploy
          </button>
        </div>
 
        {/* JAVASCRIPT .MAP METHOD: Dynamically rendering array data onto the UI */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex justify-between items-center hover:border-slate-700 transition-colors">
              <span className="text-sm font-medium text-slate-300">{task.title}</span>
              <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                task.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                task.status === "In Progress" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                "bg-slate-500/10 text-slate-400 border-slate-500/20"
              }`}>
                {task.status}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
