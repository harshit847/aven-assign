export default function Card() {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm">
      
      <div className="flex justify-between">
        <h3 className="font-medium">Test</h3>
        <span className="cursor-pointer">⋮</span>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </p>

      <p className="text-xs text-gray-400 mt-4">
        Created On: 14/07/2025
      </p>
    </div>
  );
}