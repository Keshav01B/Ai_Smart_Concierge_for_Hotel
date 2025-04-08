import { create } from 'zustand';
import { supabase, subscribeToServiceRequests } from '../lib/supabase';
import { ServiceRequest } from '../types';

interface ServiceState {
  requests: ServiceRequest[];
  isLoading: boolean;
  error: string | null;
  fetchRequests: (roomNumber?: string) => Promise<void>;
  addRequest: (request: Omit<ServiceRequest, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateRequest: (id: string, updates: Partial<ServiceRequest>) => Promise<void>;
  subscribeToUpdates: (roomNumber?: string) => () => void;
}

export const useServiceStore = create<ServiceState>((set, get) => ({
  requests: [],
  isLoading: false,
  error: null,

  fetchRequests: async (roomNumber?: string) => {
    set({ isLoading: true, error: null });
    try {
      let query = supabase.from('service_requests').select('*');
      
      if (roomNumber) {
        query = query.eq('room_number', roomNumber);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      // Map snake_case to camelCase
      const mappedData = data.map(request => ({
        ...request,
        userId: request.user_id,
        roomNumber: request.room_number,
        serviceType: request.service_type,
        preferredTime: request.preferred_time,
        specialNotes: request.special_notes,
        createdAt: request.created_at,
        updatedAt: request.updated_at,
        assignedStaffId: request.assigned_staff_id
      }));
      set({ requests: mappedData });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  addRequest: async (request) => {
    try {
      // Map camelCase to snake_case
      const { error } = await supabase
        .from('service_requests')
        .insert({
          user_id: request.userId,
          room_number: request.roomNumber,
          service_type: request.serviceType,
          description: request.description,
          preferred_time: request.preferredTime,
          status: request.status,
          special_notes: request.specialNotes,
          assigned_staff_id: request.assignedStaffId
        });
      
      if (error) throw error;
    } catch (error) {
      set({ error: error.message });
    }
  },

  updateRequest: async (id, updates) => {
    try {
      // Map camelCase to snake_case
      const snakeCaseUpdates = {
        ...(updates.userId && { user_id: updates.userId }),
        ...(updates.roomNumber && { room_number: updates.roomNumber }),
        ...(updates.serviceType && { service_type: updates.serviceType }),
        ...(updates.description && { description: updates.description }),
        ...(updates.preferredTime && { preferred_time: updates.preferredTime }),
        ...(updates.status && { status: updates.status }),
        ...(updates.specialNotes && { special_notes: updates.specialNotes }),
        ...(updates.assignedStaffId && { assigned_staff_id: updates.assignedStaffId })
      };

      const { error } = await supabase
        .from('service_requests')
        .update(snakeCaseUpdates)
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      set({ error: error.message });
    }
  },

  subscribeToUpdates: (roomNumber?: string) => {
    const callback = (payload: any) => {
      const { requests } = get();
      const { eventType, new: newRecord, old: oldRecord } = payload;

      // Map snake_case to camelCase for new records
      const mapRecord = (record: any) => ({
        ...record,
        userId: record.user_id,
        roomNumber: record.room_number,
        serviceType: record.service_type,
        preferredTime: record.preferred_time,
        specialNotes: record.special_notes,
        createdAt: record.created_at,
        updatedAt: record.updated_at,
        assignedStaffId: record.assigned_staff_id
      });

      switch (eventType) {
        case 'INSERT':
          set({ requests: [mapRecord(newRecord), ...requests] });
          break;
        case 'UPDATE':
          set({
            requests: requests.map((request) =>
              request.id === oldRecord.id ? mapRecord(newRecord) : request
            ),
          });
          break;
        case 'DELETE':
          set({
            requests: requests.filter((request) => request.id !== oldRecord.id),
          });
          break;
      }
    };

    return subscribeToServiceRequests(callback, roomNumber);
  },
}));