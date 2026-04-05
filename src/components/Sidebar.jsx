export default function Sidebar() {
  return (
    <div className="w-64 bg-white h-screen border-r p-5 text-sm">
      
      <div className="mb-6 text-gray-400">MY PROJECTS</div>
      <ul className="space-y-3 mb-6">
        <li>Agents</li>
        <li>AI Models</li>
        <li>Library</li>
      </ul>

      <div className="mb-6 text-gray-400">ORCHESTRATOR</div>
      <ul className="space-y-3 mb-6">
        <li>Published</li>
        <li>Machines</li>
        <li>Queues</li>
        <li>Triggers</li>
        <li>Jobs</li>
        <li>Executions</li>
        <li>Vault</li>
        <li className="bg-[#EEF2FF] text-[#4F46E5] px-3 py-2 rounded">
          Knowledge Base
        </li>
        <li>Key Store</li>
      </ul>

      <div className="text-gray-400 mb-4">ADMIN</div>
      <ul className="space-y-3">
        <li>Tenant</li>
        <li>Integrations</li>
      </ul>
    </div>
  );
}