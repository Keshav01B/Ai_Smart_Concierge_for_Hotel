import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useServiceStore } from '../store/serviceStore';
import ServiceRequestList from '../components/ServiceRequestList';
import { LogOut, Filter } from 'lucide-react';
import { ServiceRequest } from '../types';

const serviceTypes = [
  'All',
  'Room Service',
  'Housekeeping',
  'Maintenance',
  'Towels',
  'Wake-up Call',
  'Other',
] as const;

const statusTypes = [
  'All',
  'Received',
  'In Progress',
  'On the Way',
  'Completed',
] as const;

function StaffDashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { requests, updateRequest } = useServiceStore();
  
  const [selectedType, setSelectedType] = useState<typeof serviceTypes[number]>('All');
  const [selectedStatus, setSelectedStatus] = useState<typeof statusTypes[number]>('All');

  const filteredRequests = requests.filter((request) => {
    const matchesType = selectedType === 'All' || request.serviceType === selectedType;
    const matchesStatus = selectedStatus === 'All' || request.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const handleStatusUpdate = (request: ServiceRequest, newStatus: ServiceRequest['status']) => {
    updateRequest(request.id, { status: newStatus });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome, {user?.name}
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
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <Filter className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-semibold">Filters</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as typeof serviceTypes[number])}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as typeof statusTypes[number])}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                {statusTypes.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {filteredRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
              <ServiceRequestList requests={[request]} showRoom={true} />
              
              <div className="mt-4 flex items-center space-x-4">
                <select
                  value={request.status}
                  onChange={(e) => handleStatusUpdate(request, e.target.value as ServiceRequest['status'])}
                  className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                  {statusTypes.slice(1).map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <p className="text-center text-gray-600">No requests match the selected filters</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default StaffDashboard;