import React, { useState } from 'react';
import BrutalCard from '../components/BrutalCard';
import SectionHeading from '../components/SectionHeading';
import SlantButton from '../components/Button';

const ContactView: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const endpoint = isLogin ? '/api/login' : '/api/register';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          localStorage.setItem('token', data.token);
          setMessage('Login successful! Redirecting...');
          // Redirect to dashboard or home page
          window.location.href = '/';
        } else {
          setMessage('Registration successful! Please login.');
          setIsLogin(true);
        }
      } else {
        setMessage(data.error || 'An error occurred.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div className="py-20 animate-in zoom-in-95 duration-500 bg-slate-50 min-h-[50vh] flex items-center">
       <div className="max-w-xl mx-auto px-4 w-full">
          <BrutalCard className="p-10">
             <div className="flex border-b-4 border-black mb-6">
                <button onClick={() => setIsLogin(true)} className={`flex-1 p-4 font-black uppercase tracking-widest text-lg ${isLogin ? 'bg-black text-white' : 'bg-slate-200 text-black'}`}>Login</button>
                <button onClick={() => setIsLogin(false)} className={`flex-1 p-4 font-black uppercase tracking-widest text-lg ${!isLogin ? 'bg-black text-white' : 'bg-slate-200 text-black'}`}>Register</button>
             </div>
             <SectionHeading title={isLogin ? 'System Login' : 'Create Account'} />
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase tracking-widest text-black">Email Address</label>
                   <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-4 border-4 border-black font-black outline-none focus:bg-yellow-50 text-black placeholder:text-slate-300" placeholder="user@example.com" required />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase tracking-widest text-black">Password</label>
                   <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-4 border-4 border-black font-black outline-none focus:bg-yellow-50 text-black placeholder:text-slate-300" placeholder="••••••••" required />
                </div>
                <SlantButton variant="black" className="w-full text-lg py-4">{isLogin ? 'Authenticate' : 'Register'}</SlantButton>
             </form>
             {message && <p className="mt-4 text-center font-bold">{message}</p>}
          </BrutalCard>
       </div>
    </div>
  );
};

export default ContactView;
