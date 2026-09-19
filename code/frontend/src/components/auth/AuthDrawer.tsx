import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { useUserController } from '@/controllers/useUserController';

interface AuthDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'register';
}

export const AuthDrawer: React.FC<AuthDrawerProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login',
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  // User Controller Hook
  const { loading, errors, registerUser, clearErrors } = useUserController();

  // Synchronize tab with defaultTab when drawer opens or defaultTab changes
  const [prevProps, setPrevProps] = useState({ isOpen, defaultTab });
  if (prevProps.isOpen !== isOpen || prevProps.defaultTab !== defaultTab) {
    setPrevProps({ isOpen, defaultTab });
    if (isOpen) {
      setTab(defaultTab);
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTabSwitch = (newTab: 'login' | 'register') => {
    setTab(newTab);
    clearErrors();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'register') {
      const success = await registerUser(formData);
      if (success) {
        setFormData({ name: '', email: '', password: '', phone: '' });
        onClose();
      }
    } else {
      // Mock login handling or existing auth handler
      onClose();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="flex flex-col p-0 w-full sm:max-w-[440px] border-l border-[#EAE6DF] bg-white text-[#1C3326] shadow-2xl overflow-y-auto"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-7 pt-7 pb-4 border-b border-[#F0ECE1]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C4923E] inline-block shadow-xs shrink-0" />
            <span className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#4A453E]">
              Wayfarer Guest Access
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 px-7 pt-5 pb-8 flex flex-col justify-between">
          <div>
            {/* Title & Description */}
            <div className="mb-6">
              <SheetTitle className="text-3xl font-serif font-bold text-[#1C3326] tracking-tight mb-2 leading-tight">
                {tab === 'login' ? 'Welcome to Wayfarer' : 'Create Account'}
              </SheetTitle>
              <SheetDescription className="text-xs text-[#5C5851] leading-relaxed font-normal">
                {tab === 'login'
                  ? 'Manage your curated itineraries, custom tour requests, and private chauffeur bookings.'
                  : 'Join Wayfarer to create saved itineraries, request custom tour arrangements, and manage luxury bookings.'}
              </SheetDescription>
            </div>

            {/* Segmented Tab Pill Selector */}
            <div className="bg-[#F5F3ED] p-1 rounded-xl border border-[#E8E4DA] flex items-center mb-6">
              <button
                type="button"
                onClick={() => handleTabSwitch('login')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer relative ${
                  tab === 'login'
                    ? 'bg-white text-[#1C3326] shadow-xs border-b-2 border-[#C4923E]'
                    : 'text-[#6B665E] hover:text-[#1C3326] font-semibold'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('register')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer relative ${
                  tab === 'register'
                    ? 'bg-white text-[#1C3326] shadow-xs border-b-2 border-[#C4923E]'
                    : 'text-[#6B665E] hover:text-[#1C3326] font-semibold'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Social Logins */}
            <div className="space-y-3 mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 border border-[#E6E1D7] rounded-xl bg-white hover:bg-[#F9F8F5] transition-all text-xs font-bold text-[#2C2823] shadow-xs cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 border border-[#E6E1D7] rounded-xl bg-white hover:bg-[#F9F8F5] transition-all text-xs font-bold text-[#2C2823] shadow-xs cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.16-1.9-14.49-6.07-3.26-2.62-7.14-7.24-11.64-13.85-5.99-8.7-10.74-18.66-14.26-29.88-3.52-11.22-5.28-21.84-5.28-31.85 0-13.06 3.44-23.95 10.33-32.66 6.88-8.7 15.66-13.17 26.33-13.4 4.58 0 9.7 1.16 15.37 3.49 5.66 2.33 9.49 3.49 11.49 3.49 1.78 0 5.82-1.22 12.12-3.67 6.3-2.44 11.66-3.55 16.08-3.32 11.96.94 21.43 5.43 28.4 13.48-10.63 6.44-15.82 15.22-15.58 26.35.25 8.7 3.52 16.03 9.8 22 6.28 5.97 13.9 9.38 22.86 10.23-2.58 7.55-5.95 14.9-10.1 22.05zM119.22 31.85c0-6.62 2.45-12.92 7.35-18.9 4.9-5.98 10.98-9.76 18.24-11.35.49 1.1.74 2.21.74 3.35 0 6.55-2.51 12.87-7.53 18.96-5.02 6.09-11.08 9.93-18.18 11.53-.25-.97-.62-2.16-.62-3.59z" />
                </svg>
                <span>Continue with Apple</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-6">
              <div className="grow border-t border-[#E6E1D7]"></div>
              <span className="shrink mx-3 text-[10px] font-extrabold tracking-[0.14em] text-[#857F74] uppercase">
                Or Continue with Email
              </span>
              <div className="grow border-t border-[#E6E1D7]"></div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'register' && (
                <div>
                  <label htmlFor="name" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{errors.name}</p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="email" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="guest@wayfarer.lk"
                  className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                />
                {errors.email && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">{errors.email}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="password" className="text-xs font-bold text-[#2C2823]">
                    Password
                  </label>
                  {tab === 'login' && (
                    <button
                      type="button"
                      className="text-xs font-semibold text-[#C4923E] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••••••"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl pl-4 pr-11 py-3 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#857F74] hover:text-[#2C2823] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">{errors.password}</p>
                )}
              </div>

              {tab === 'register' && (
                <div>
                  <label htmlFor="phone" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+94 77 123 4567"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                </div>
              )}

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 bg-[#C4923E] hover:bg-[#B3822E] active:scale-[0.99] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md shadow-[#C4923E]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>
                      {tab === 'login' ? 'Sign In to Your Journey' : 'Create Your Account'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer Switcher */}
          <div className="mt-8 pt-4 border-t border-[#F0ECE1] text-center">
            <p className="text-xs text-[#5C5851] font-normal">
              {tab === 'login' ? (
                <>
                  Don't have a Wayfarer account?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('register')}
                    className="font-bold text-[#1C3326] hover:text-[#C4923E] underline ml-1 cursor-pointer transition-colors"
                  >
                    Create one now
                  </button>
                </>
              ) : (
                <>
                  Already have a Wayfarer account?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('login')}
                    className="font-bold text-[#1C3326] hover:text-[#C4923E] underline ml-1 cursor-pointer transition-colors"
                  >
                    Sign in now
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
