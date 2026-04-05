import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import Modal from "../components/Modal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <div className="flex-1 bg-gray-100 p-4">
        
        <div className="bg-white p-4 mt-4 rounded-lg">
          
          {/* Top */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Knowledge Base</h2>

            <div className="flex gap-3">
              <input
                placeholder="Search..."
                className="border px-3 py-1 rounded"
              />
              <button
                onClick={() => setOpen(true)}
                className="bg-[#4F46E5] text-white px-4 py-1 rounded"
              >
                + Create New
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-3 gap-4">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </div>

          {/* Footer */}
          <div className="flex justify-between mt-6 text-xs text-gray-500">
            <span>6 rows</span>
            <span>Rows per page 10 | page 1 of 1</span>
          </div>
        </div>

        <Modal isOpen={open} onClose={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}