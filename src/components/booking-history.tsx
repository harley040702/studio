
'use client';

const history = [
    { id: 1, name: 'Past Booking 1', status: 'approved' },
    { id: 2, name: 'Past Booking 2', status: 'rejected' },
];

export default function BookingHistory() {
  return (
    <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
      <h2 className="text-xl font-bold text-green-400 mb-4 text-center">
        My Booking History
      </h2>
      <ul id="userHistoryList" className="space-y-3">
        {history.map(item => (
            <li key={item.id} className={`pending-item status-${item.status} p-3 rounded-lg bg-gray-800`}>
                {item.name}
            </li>
        ))}
      </ul>
    </div>
  );
}
