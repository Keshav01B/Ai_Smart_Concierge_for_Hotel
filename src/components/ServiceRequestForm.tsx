import React, { useState } from 'react';
import { Clock, MessageSquare } from 'lucide-react';
import { useServiceStore } from '../store/serviceStore';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

const serviceTypes = [
  'Room Service',
  'Housekeeping',
  'Maintenance',
  'Towels',
  'Wake-up Call',
  'Other',
] as const;

export default function ServiceRequestForm() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const addRequest = useServiceStore((state) => state.addRequest);
  const [serviceType, setServiceType] = useState<typeof serviceTypes[number]>('Room Service');
  const [description, setDescription] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiMessage, setAiMessage] = useState('');

  const processAiRequest = async (message: string) => {
    if (!user?.roomNumber) return;

    setIsProcessing(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/process-request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          message,
          roomNumber: user.roomNumber,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to process request');
      }

      const data = await response.json();
      setServiceType(data.service_type);
      setDescription(data.description);
      if (data.preferred_time) {
        setPreferredTime(data.preferred_time);
      }
      toast.success('Request processed successfully!');
    } catch (error) {
      toast.error('Failed to process request');
      console.error('Error:', error);
    } finally {
      setIsProcessing(false);
      setAiMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user?.roomNumber) return;

    try {
      await addRequest({
        userId: user.id,
        roomNumber: user.roomNumber,
        serviceType,
        description,
        preferredTime,
        status: 'Received',
      });

      toast.success(t('requestSubmitted'));
      setDescription('');
      setPreferredTime('');
      setAiMessage('');
    } catch (error) {
      toast.error(t('requestFailed'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">{t('requestService')}</h2>
      
      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('naturalLanguageRequest')}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={aiMessage}
              onChange={(e) => setAiMessage(e.target.value)}
              placeholder={t('typeYourRequest')}
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={() => processAiRequest(aiMessage)}
              disabled={isProcessing || !aiMessage}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('serviceType')}
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value as typeof serviceTypes[number])}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            {serviceTypes.map((type) => (
              <option key={type} value={type}>
                {t(type.toLowerCase().replace(' ', ''))}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('description')}
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder={t('describeRequest')}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t('preferredTime')}
          </label>
          <div className="relative">
            <input
              type="time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 pl-10"
            />
            <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {t('submit')}
        </button>
      </div>
    </form>
  );
}