
'use client';

const trips = [
    { id: 1, name: 'Trip to Destination A'},
    { id: 2, name: 'Trip to Destination B'},
];

export default function DriverPortal() {
  return (
    <div className="flex-grow flex flex-col gap-6 w-full max-w-4xl">
        <div className="bg-gray-900 bg-opacity-80 p-6 rounded-2xl card-style">
            <h2 className="text-xl font-bold text-green-400 mb-4 text-center">My Assigned Trips</h2>
            <ul id="driverTripList" className="space-y-3">
                {trips.map(trip => (
                    <li key={trip.id} className="p-3 rounded-lg bg-gray-800">{trip.name}</li>
                ))}
            </ul>
        </div>
    </div>
  );
}
