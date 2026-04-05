export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#4F46E5] text-white px-5 py-2 rounded-lg hover:opacity-90"
    >
      {children}
    </button>
  );
}