
import React, { useState } from 'react';
import { Globe, Mail, Lock, ArrowRight, X } from 'lucide-react';
import { User } from '../types';
import { INITIAL_USER } from '../constants';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Google Sign-In Simulation State
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      ...INITIAL_USER,
      email: email || INITIAL_USER.email,
      name: email.split('@')[0] || INITIAL_USER.name
    });
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail || !googleName) return;
    
    onLogin({
      id: `google-${Date.now()}`,
      name: googleName,
      email: googleEmail,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(googleName)}&background=0D8ABC&color=fff`,
      preferences: INITIAL_USER.preferences
    });
    setShowGoogleModal(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 relative">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex w-full max-w-4xl z-10">
        <div className="hidden md:flex md:w-1/2 bg-blue-600 p-12 text-white flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <div className="flex items-center gap-2 mb-8">
              <Globe className="w-10 h-10 text-white" />
              <span className="text-2xl font-bold">GlobalTrotters</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Discover your next great adventure.</h1>
            <p className="text-blue-100 text-lg">Join thousands of travelers planning their perfect journeys with our intuitive itinerary builder.</p>
          </div>
          
          <div className="z-10 bg-blue-500/30 p-6 rounded-2xl backdrop-blur-sm border border-blue-400/30">
            <p className="italic mb-2">"The best travel app I've used. Planning my Euro-trip was seamless and fun!"</p>
            <p className="font-semibold text-sm">— Sarah Jenkins, Digital Nomad</p>
          </div>

          <div className="absolute top-[-100px] right-[-100px] w-64 h-64 bg-blue-500 rounded-full opacity-50 blur-3xl"></div>
          <div className="absolute bottom-[-100px] left-[-100px] w-64 h-64 bg-indigo-700 rounded-full opacity-50 blur-3xl"></div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500">
              {isLogin ? 'Please enter your details to sign in.' : 'Start your journey with us today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Forgot Password?</button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-gray-200 w-full"></div>
              <span className="bg-white px-4 text-sm text-gray-400 absolute">Or continue with</span>
            </div>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => setShowGoogleModal(true)}
                className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-bold text-gray-700 w-full"
              >
                <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
                Sign in with Google
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-blue-600 hover:text-blue-700"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>

      {/* Modernized Dark-Theme Google Modal with White Text */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-700 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-10">
              <div className="flex flex-col items-center text-center mb-8">
                <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-12 h-12 mb-4 drop-shadow-lg" alt="Google" />
                <h3 className="text-2xl font-bold text-white">Sign in</h3>
                <p className="text-slate-400 mt-2">to continue to GlobalTrotters</p>
              </div>

              <form onSubmit={handleGoogleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-blue-400 uppercase tracking-widest ml-1">Email or phone</label>
                  <input 
                    type="email" 
                    required
                    autoFocus
                    placeholder="Enter your Gmail address"
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                  <div className="flex justify-start px-1">
                    <button type="button" className="text-sm font-semibold text-blue-400 hover:text-blue-300">Forgot email?</button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-blue-400 uppercase tracking-widest ml-1">Your Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your name"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                <p className="text-sm text-slate-400 px-1 leading-relaxed">
                  To continue, Google will share your name, email address, and profile picture with GlobalTrotters.{' '}
                  <button type="button" className="text-blue-400 font-semibold hover:underline">Learn more</button>
                </p>

                <div className="flex items-center justify-between mt-10 gap-4">
                  <button 
                    type="button" 
                    onClick={() => setShowGoogleModal(false)}
                    className="flex-1 py-3 text-sm font-bold text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-900/40 transition-all active:scale-[0.97]"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
            <div className="bg-black/20 px-10 py-5 border-t border-slate-800 flex justify-between text-[11px] font-bold text-slate-500 uppercase tracking-tighter">
              <div className="flex gap-4">
                <button type="button" className="hover:text-slate-300">English (US)</button>
              </div>
              <div className="flex gap-4">
                <button type="button" className="hover:text-slate-300">Privacy</button>
                <button type="button" className="hover:text-slate-300">Terms</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
