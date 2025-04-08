export type User = {
  id: string;
  role: 'guest' | 'staff';
  roomNumber?: string;
  staffId?: string;
  name?: string;
};

export type ServiceRequest = {
  id: string;
  userId: string;
  roomNumber: string;
  serviceType: 'Room Service' | 'Housekeeping' | 'Maintenance' | 'Towels' | 'Wake-up Call' | 'Other';
  description: string;
  preferredTime?: string;
  status: 'Received' | 'In Progress' | 'On the Way' | 'Completed';
  eta?: string;
  specialNotes?: string;
  createdAt: string;
  updatedAt: string;
  assignedStaffId?: string;
};

export type Feedback = {
  id: string;
  serviceRequestId: string;
  rating: number;
  comment: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  createdAt: string;
};