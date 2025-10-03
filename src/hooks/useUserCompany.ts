import { useState, useEffect } from 'react';
import useAuthStore from '@/store/authStore';

export const useUserCompany = () => {
  const { user } = useAuthStore();
  const [companyId, setCompanyId] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');

  useEffect(() => {
    if (user?.company) {
      setCompanyId(user.company.id || '');
      setCompanyName(user.company.name || '');
    }
  }, [user]);

  return {
    companyId,
    companyName,
    hasCompany: !!companyId,
  };
};
