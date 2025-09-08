
'use client';

const pendingRequests = [
    { id: 1, name: 'Request 1', status: 'pending' },
    { id: 2, name: 'Request 2', status: 'pending' },
];

export default function ManageRequests() {
  return (
    <div className="hidden bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        Pending Requests
      </h2>
      <ul id="pendingList" className="space-y-3">
        {pendingRequests.map(req => (
            <li key={req.id} className="pending-item status-pending p-3 rounded-lg bg-gray-800">
                {req.name}
            </li>
        ))}
      </ul>
    </div>
  );
}
