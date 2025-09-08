
'use client';

const pendingRequests: any[] = [];

export default function ManageRequests() {
  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        Pending Requests
      </h2>
      <ul id="pendingList" className="space-y-3">
        {pendingRequests.length > 0 ? (
            pendingRequests.map(req => (
                <li key={req.id} className="pending-item status-pending p-3 rounded-lg bg-gray-800">
                    {req.name}
                </li>
            ))
        ) : (
            <li className="text-center text-gray-400">No pending requests.</li>
        )}
      </ul>
    </div>
  );
}
