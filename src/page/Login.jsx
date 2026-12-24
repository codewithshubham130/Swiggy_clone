import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, UtensilsCrossed } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:3001/Login', { email, password });
      if (result.data === 'success' || result.data?.success) {
        navigate('/');
      } else {
        setError('Those details don’t match an account. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to the login service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] text-[#24201d] lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#211b17] lg:block">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85" alt="A table full of delicious food" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17110d]/90 via-[#17110d]/20 to-[#17110d]/20" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white xl:p-16">
          <Link to="/" className="flex w-fit items-center gap-3 text-xl font-black tracking-tight"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fc8019]"><UtensilsCrossed size={22}/></span> swiggy<span className="text-[#fc8019]">.</span></Link>
          <div className="max-w-xl pb-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-[#ffb36f]">Good food. Good mood.</p>
            <h1 className="text-5xl font-black leading-[1.08] xl:text-6xl">Your next favourite meal is just a few taps away.</h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-white/75">Sign in and let something delicious find its way to your door.</p>
          </div>
          <p className="text-sm text-white/60">Made for food lovers, every day.</p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-[#77716b] transition hover:text-[#fc8019]"><ArrowLeft size={17}/> Back to home</Link>
          <div className="mb-8 lg:hidden"><span className="inline-flex items-center gap-2 text-xl font-black"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fc8019] text-white"><UtensilsCrossed size={20}/></span> swiggy<span className="text-[#fc8019]">.</span></span></div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-[#fc8019]">Welcome back</p>
          <h2 className="text-4xl font-black tracking-tight">Login to your account</h2>
          <p className="mt-3 text-[#817a73]">Pick up where your cravings left off.</p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold">Email address</label>
              <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#e9e1d9] bg-white px-4 transition focus-within:border-[#fc8019] focus-within:ring-4 focus-within:ring-[#fc8019]/10">
                <Mail size={19} className="text-[#a59b91]"/>
                <input id="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="h-full w-full bg-transparent text-sm outline-none placeholder:text-[#b8b0a8]"/>
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="text-sm font-bold">Password</label></div>
              <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#e9e1d9] bg-white px-4 transition focus-within:border-[#fc8019] focus-within:ring-4 focus-within:ring-[#fc8019]/10">
                <LockKeyhole size={19} className="text-[#a59b91]"/>
                <input id="password" type={showPassword?'text':'password'} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="h-full w-full bg-transparent text-sm outline-none placeholder:text-[#b8b0a8]"/>
                <button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'} className="text-[#a59b91] hover:text-[#fc8019]">{showPassword?<EyeOff size={19}/>:<Eye size={19}/>}</button>
              </div>
            </div>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button disabled={loading} type="submit" className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#fc8019] text-base font-extrabold text-white shadow-lg shadow-[#fc8019]/20 transition hover:-translate-y-0.5 hover:bg-[#ed710d] disabled:cursor-not-allowed disabled:opacity-60">{loading?'Signing in…':'Login'}</button>
          </form>

          <p className="mt-8 text-center text-sm text-[#817a73]">New to Swiggy? <Link to="/SignUp" className="font-extrabold text-[#e96f10] hover:underline">Create an account</Link></p>
          <p className="mt-12 text-center text-xs leading-5 text-[#aaa198]">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </section>
    </main>
  );
};

export default Login;
