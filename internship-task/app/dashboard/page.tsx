'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl mb-4">Dashboard</h1>
        <p>Welcome, {user.name} ({user.role})</p>
        <button onClick={handleLogout} className="bg-red-500 text-white p-2 mt-4">Logout</button>
        <a href="/tasks" className="bg-blue-500 text-white p-2 ml-4">Manage Tasks</a>
      </div>
    </div>
  );
}