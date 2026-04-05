export default function Header() {
  return (
    <div className="bg-gradient-to-r from-[#1E1B4B] to-[#4F46E5] px-6 py-3 flex items-center justify-between text-white w-full">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white/20 rounded-md"></div>
        <span className="font-semibold">Workspace</span>

        <select className="bg-white/10 text-sm px-2 py-1 rounded">
          <option>Workspace 1</option>
        </select>
      </div>

      {/* Center Search */}
      <input
        type="text"
        placeholder="Search..."
        className="bg-white/10 px-4 py-2 rounded-lg w-1/3 outline-none"
      />

      {/* Right */}
      <div className="w-8 h-8 bg-white rounded-full text-black flex items-center justify-center">
        OK
      </div>
    </div>
  );
}