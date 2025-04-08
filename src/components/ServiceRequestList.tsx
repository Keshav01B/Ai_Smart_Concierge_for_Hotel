import React from 'react';
import { Clock, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { ServiceRequest } from '../types';

const statusIcons = {
  'Received': AlertCircle,
  'In Progress': Loader2,
  'On the Way': Clock,
  'Completed': CheckCircle,
};

const statusColors = {
  'Received': 'text-yellow-500',
  'In Progress': 'text-blue-500',
  'On the Way': 'text-purple-500',
  'Completed': 'text-green-500',
};

interface Props {
  requests: ServiceRequest[];
  showRoom?: boolean;
}

export default function ServiceRequestList({ requests, showRoom = false }: Props) {
  return (
    <div className="space-y-4">
      {requests.map((request) => {
        const StatusIcon = statusIcons[request.status];
        const statusColor = statusColors[request.status];
        
        return (
          <div
            key={request.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {request.serviceType}
                </h3>
                {showRoom && (
                  <p className="text-sm text-gray-600">Room {request.roomNumber}</p>
                )}
                <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                {request.preferredTime && (
                  <p className="text-sm text-gray-600 mt-1">
                    Preferred Time: {request.preferredTime}
                  </p>
                )}
                {request.eta && (
                  <p className="text-sm text-gray-600 mt-1">
                    ETA: {new Date(request.eta).toLocaleTimeString()}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <StatusIcon className={`h-5 w-5 ${statusColor}`} />
                <span className={`text-sm font-medium ${statusColor}`}>
                  {request.status}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}