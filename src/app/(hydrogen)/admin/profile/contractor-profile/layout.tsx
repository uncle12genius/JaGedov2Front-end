'use client';

import { useEffect, useState } from 'react';
import apiRequest from '@/lib/apiService';
import { useSearchParams } from 'next/navigation';

export default function ProfileSettingsLayout({
  children,
  create,
  edit,
}: {
  children: React.ReactNode;
  create: React.ReactNode;
  edit: React.ReactNode;
}) {
  const searchparams = useSearchParams();
  const userId = searchparams.get('profileId');

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const userDetails = await apiRequest({
          method: 'GET',
          endpoint: `/users/${userId}`,
        });
        setUser(userDetails);
      } catch (error) {
        console.error('Failed to fetch user details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserDetails();
    }
  }, [userId]);

  if (loading) {
    return <div>Loading...</div>; // You can customize the loading state
  }

  const profileCreated = user?.metadata?.profileCreated;

  return profileCreated ? <>{children}</> : <>{children}</>;
}
