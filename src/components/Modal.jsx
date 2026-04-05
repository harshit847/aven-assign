export default function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-end">
      
      <div className="bg-white w-[400px] h-full p-6 shadow-lg">
        
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-semibold">
            Create New Knowledge Base
          </h2>
          <button onClick={onClose}>✕</button>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          Best for quick answers from documents, websites and text files.
        </p>

        <input
          placeholder="Name"
          className="border w-full p-2 mb-3 rounded"
        />

        <textarea
          placeholder="Description"
          className="border w-full p-2 mb-3 rounded"
        />

        <select className="border w-full p-2 mb-3 rounded">
          <option>Qdrant</option>
        </select>

        <select className="border w-full p-2 mb-6 rounded">
          <option>text-embedding-ada-002</option>
        </select>

        <div className="flex justify-end">
          <button className="bg-[#4F46E5] text-white px-4 py-2 rounded">
            Create
          </button>
        </div>
      </div>
    </div>
  );
}