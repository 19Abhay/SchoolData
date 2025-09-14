import { useRouter } from 'next/router';
import { FaSchool, FaList, FaPlus, FaEye } from 'react-icons/fa';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="container mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-700 mb-4">School Management System</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Welcome to your friendly School Management System! Easily add new schools, browse existing ones, and keep your school directory organized with a few clicks.</p>
        </header>

        <div className="flex flex-col  gap-12 max-w-md mx-auto"
          style={{ display:'-ms-grid', alignItems: 'center', justifyContent: 'center' }}>
          <button
            onClick={() => router.push('/addSchool')}
            className="bg-indigo-600 text-white text-lg font-semibold py-4 px-6 rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}
          >
            Add  School
          </button>

          <button
            onClick={() => router.push('/showSchools')}
            className=" bg-indigo-100 text-indigo-700  text-lg font-semibold py-4 px-6 rounded-xl hover:bg-indigo-200 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',}}
          >
            View  School
          </button>
        </div>
      </div>
    </div>
  );
}
