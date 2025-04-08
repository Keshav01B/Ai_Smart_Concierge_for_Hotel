import React from 'react';
import { useAuthStore } from '../store/authStore';
import { useServiceStore } from '../store/serviceStore';
import ServiceRequestForm from '../components/ServiceRequestForm';
import ServiceRequestList from '../components/ServiceRequestList';
import { LogOut } from 'lucide-react';

function GuestDashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const requests = useServiceStore((state) => 
    state.requests.filter((req) => req.roomNumber === user?.roomNumber)
  );

  const activeRequests = requests.filter((req) => req.status !== 'Completed');
  const completedRequests = requests.filter((req) => req.status === 'Completed');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome, Room {user?.roomNumber}
          </h1>
          <button
            onClick={() => logout()}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4">Active Requests</h2>
              {activeRequests.length > 0 ? (
                <ServiceRequestList requests={activeRequests} />
              ) : (
                <p className="text-gray-600">No active requests</p>
              )}
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Completed Requests</h2>
              {completedRequests.length > 0 ? (
                <ServiceRequestList requests={completedRequests} />
              ) : (
                <p className="text-gray-600">No completed requests</p>
              )}
            </section>
          </div>

          <div>
            <ServiceRequestForm />
          </div>
        </div>
      </main>
    </div>
  );
}

export default GuestDashboard;