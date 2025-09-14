import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/schools')
      .then(res => res.json())
      .then(data => {
        setSchools(data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="loader mb-4"></div>
          <p className="text-lg text-gray-700">Loading schools...</p>
        </div>
        <style jsx>{`
          .loader {
            border: 4px solid #e0e0e0;
            border-top: 4px solid #4f46e5;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
            margin: 0 auto;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-indigo-700">School Directory</h1>
      </header>

      <div className="w-full max-w-6xl bg-white shadow-lg rounded-lg overflow-auto p-4">
        {schools.length === 0 ? (
          <p className="text-center text-gray-500">No schools available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schools.map(school => (
              <div
                key={school.id}
                className="flex flex-col bg-indigo-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="w-full bg-gray-200 rounded-t-lg overflow-hidden">
                  <Image
                    src={school.image}
                    alt={school.name}
                    width={300}
                    height={200}
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-indigo-700 mb-2">{school.name}</h3>
                  <p className="text-gray-600 text-sm mb-1"><strong>Address:</strong> {school.address}</p>
                  <p className="text-gray-600 text-sm mb-1"><strong>City:</strong> {school.city}</p>
                  <p className="text-gray-600 text-sm mb-1"><strong>State:</strong> {school.state}</p>
                  <p className="text-gray-600 text-sm mb-1"><strong>Contact:</strong> {school.contact}</p>
                  <p className="text-gray-600 text-sm"><strong>Email:</strong> {school.email_id}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
