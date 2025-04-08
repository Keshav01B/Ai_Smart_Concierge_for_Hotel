import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hotel } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

function Login() {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const [role, setRole] = useState<'guest' | 'staff'>('guest');
  const [roomNumber, setRoomNumber] = useState('');
  const [staffId, setStaffId] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (role === 'guest' && !roomNumber) {
      setError('Room number is required');
      return;
    }

    if (role === 'staff') {
      if (!staffId || !name) {
        setError('Staff ID and name are required');
        return;
      }
      if (staffId !== '123') {
        setError('Invalid Staff ID');
        return;
      }
    }

    setUser({
      id: Math.random().toString(),
      role,
      roomNumber: role === 'guest' ? roomNumber : undefined,
      staffId: role === 'staff' ? staffId : undefined,
      name: role === 'staff' ? name : undefined,
    });

    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Hotel className="mx-auto h-12 w-12 text-indigo-600" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Hotel Service Portal
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div className="flex justify-center space-x-4">
              <button
                type="button"
                onClick={() => setRole('guest')}
                className={`px-4 py-2 rounded-md ${
                  role === 'guest'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Guest
              </button>
              <button
                type="button"
                onClick={() => setRole('staff')}
                className={`px-4 py-2 rounded-md ${
                  role === 'staff'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Staff
              </button>
            </div>

            {role === 'guest' ? (
              <div>
                <label htmlFor="room-number" className="sr-only">
                  Room Number
                </label>
                <input
                  id="room-number"
                  name="room-number"
                  type="text"
                  required
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Room Number"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                />
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="staff-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="staff-name"
                    name="staff-name"
                    type="text"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="Staff Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="staff-id" className="sr-only">
                    Staff ID
                  </label>
                  <input
                    id="staff-id"
                    name="staff-id"
                    type="password"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="Staff ID"
                    value={staffId}
                    onChange={(e) => setStaffId(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;