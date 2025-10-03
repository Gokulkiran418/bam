import { useEffect, useState } from 'react';
import { Client, clientService } from '@/service/clientService';

export interface FormattedClient extends Client {
  // Parsed phone number components for messaging
  dial: string;
  phone: string;
  // Flag to identify as client in contact lists
  isClient: true;
}

/**
 * Parses an E.164 formatted phone number into country code and number
 * @param e164Phone - Phone number in E.164 format (e.g., "+15551234567")
 * @returns Object with dial (country code) and phone (number without country code)
 */
export const parsePhoneNumber = (e164Phone: string): { dial: string; phone: string } => {
  if (!e164Phone || !e164Phone.startsWith('+')) {
    return { dial: '', phone: e164Phone || '' };
  }

  const cleanPhone = e164Phone.substring(1); // Remove the '+'
  
  // Handle common country codes: +1, +52, +51
  if (cleanPhone.startsWith('1') && cleanPhone.length === 11) {
    return { dial: '1', phone: cleanPhone.substring(1) };
  }
  if (cleanPhone.startsWith('52') && cleanPhone.length >= 12) {
    return { dial: '52', phone: cleanPhone.substring(2) };
  }
  if (cleanPhone.startsWith('51') && cleanPhone.length >= 11) {
    return { dial: '51', phone: cleanPhone.substring(2) };
  }
  
  // Default: assume first digit is country code (fallback)
  return { dial: cleanPhone.charAt(0), phone: cleanPhone.substring(1) };
};

/**
 * Formats client data for use in messaging system
 * @param client - Client from the client service
 * @returns FormattedClient with parsed phone components
 */
export const formatClientForMessaging = (client: Client): FormattedClient => {
  const { dial, phone } = parsePhoneNumber(client.primaryPhone);
  
  return {
    ...client,
    dial,
    phone,
    isClient: true,
  };
};

/**
 * Hook to fetch and format user's clients for messaging
 */
export const useUserClients = () => {
  const [clients, setClients] = useState<FormattedClient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch only active clients with a reasonable limit
      const response = await clientService.paginate({
        isActive: true,
        limit: 100, // Reasonable limit for dropdown selection
      });
      
      // Format clients for messaging use
      const formattedClients = response.data
        .filter(client => client.primaryPhone) // Only clients with phone numbers
        .map(formatClientForMessaging);
      
      setClients(formattedClients);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch clients');
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch on mount
  useEffect(() => {
    fetchClients();
  }, []);

  return {
    clients,
    loading,
    error,
    refetch: fetchClients,
  };
};

export default useUserClients;
