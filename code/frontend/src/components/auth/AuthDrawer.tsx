import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/Sheet';
import { useUserController } from '@/controllers/useUserController';
import { useLoginMutation } from '@/hooks/queries/useAuthQuery';
import { ADMIN_ROUTES, PUBLIC_ROUTES } from '@/routes/routePaths';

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
  const navigate = useNavigate();
  const [tab, setTab] = useState<'login' | 'register'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  // User Registration Controller Hook
  const { loading: registerLoading, errors, registerUser, clearErrors } = useUserController();

  // Login Mutation Hook with Role-Based Redirection
  const loginMutation = useLoginMutation({
    onSuccessCallback: (data) => {
      setFormData({ name: '', email: '', password: '', phone: '' });
      onClose();

      // Role-Based Navigation
      if (data.user.role === 'ADMIN') {
        navigate(ADMIN_ROUTES.DASHBOARD);
      } else if (data.user.role === 'GUIDE') {
        navigate(ADMIN_ROUTES.TOURS);
      } else {
        // Tourist stays on current page / closes drawer
        if (window.location.pathname === '/login') {
          navigate(PUBLIC_ROUTES.HOME);
        }
      }
    },
  });

  const isSubmitting = registerLoading || loginMutation.isPending;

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
      loginMutation.mutate({
        email: formData.email,
        password: formData.password,
      });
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
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  tab === 'login'
                    ? 'bg-white text-[#1C3326] shadow-xs'
                    : 'text-[#857F74] hover:text-[#1C3326]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('register')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  tab === 'register'
                    ? 'bg-white text-[#1C3326] shadow-xs'
                    : 'text-[#857F74] hover:text-[#1C3326]'
                }`}
              >
                Register
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'register' && (
                <div>
                  <label htmlFor="name" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Sachi Prabashana"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{errors.name}</p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="email" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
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
                    Password *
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
                    required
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
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#C4923E] hover:bg-[#B3822E] active:scale-[0.99] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md shadow-[#C4923E]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </div>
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
