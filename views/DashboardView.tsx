
import React, { useState, useEffect } from 'react';
import BrutalCard from '../components/BrutalCard';
import SectionHeading from '../components/SectionHeading';
import SlantButton from '../components/Button';

interface Subscription {
  plan: string;
  status: string;
  nextBilling: string;
}

interface Purchase {
  id: number;
  item: string;
  date: string;
  price: number;
}

const DashboardView: React.FC = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/'; // Redirect to login if no token
        return;
      }

      try {
        // In a real app, you would decode the JWT to get the user's email
        const decodedToken = JSON.parse(atob(token.split('.')[1]));
        setUserEmail(decodedToken.email);

        const response = await fetch('/api/user-data', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }

        const data = await response.json();
        setSubscription(data.subscriptions[0] || null); // Assuming one subscription for simplicity
        setPurchases(data.purchases);
      } catch (err) {
        setError('Failed to load dashboard data. Please try logging in again.');
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="py-20 text-center text-red-600 font-bold">{error}</div>;
  }

  return (
    <div className="py-20 animate-in zoom-in-95 duration-500 bg-slate-50 min-h-[50vh] flex items-center">
      <div className="max-w-4xl mx-auto px-4 w-full space-y-10">
        <div className="flex justify-between items-center">
          <SectionHeading title="Your Dashboard" />
          <SlantButton onClick={handleLogout} variant="secondary">Logout</SlantButton>
        </div>

        {userEmail && <p className="text-lg font-bold">Welcome, {userEmail}!</p>}

        <BrutalCard className="p-10">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6">Subscription Status</h2>
          {subscription ? (
            <div className="space-y-4">
              <p><span className="font-bold">Plan:</span> {subscription.plan}</p>
              <p><span className="font-bold">Status:</span> <span className="text-green-600 font-bold">{subscription.status}</span></p>
              <p><span className="font-bold">Next Billing Date:</span> {subscription.nextBilling}</p>
            </div>
          ) : (
            <p>No active subscription.</p>
          )}
        </BrutalCard>

        <BrutalCard className="p-10">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6">Purchase History</h2>
          {purchases.length > 0 ? (
            <table className="w-full border-collapse border-4 border-black">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 font-black uppercase tracking-widest text-left">Item</th>
                  <th className="p-4 font-black uppercase tracking-widest text-left">Date</th>
                  <th className="p-4 font-black uppercase tracking-widest text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map(purchase => (
                  <tr key={purchase.id} className="border-b-2 border-black">
                    <td className="p-4 font-bold">{purchase.item}</td>
                    <td className="p-4">{purchase.date}</td>
                    <td className="p-4 font-bold text-right">${purchase.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No purchase history.</p>
          )}
        </BrutalCard>
      </div>
    </div>
  );
};

export default DashboardView;
