import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/Sheet';
import { useRegisterMutation, useLoginMutation } from '@/hooks/queries/useAuthQuery';
import { ADMIN_ROUTES, PUBLIC_ROUTES, GUIDE_ROUTES } from '@/routes/routePaths';
import {
  loginSchema,
  registerUserSchema,
  type LoginSchemaInput,
  type RegisterUserSchemaInput,
} from '@/validations/auth.schema';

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

  // Login Form Hook
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    reset: resetLogin,
    formState: { errors: loginErrors },
  } = useForm<LoginSchemaInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  // Register Form Hook
  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    reset: resetSignup,
    formState: { errors: signupErrors },
  } = useForm<RegisterUserSchemaInput>({
    resolver: zodResolver(registerUserSchema),
    defaultValues: { name: '', email: '', password: '', phone: '' },
  });

  // Register Mutation
  const registerMutation = useRegisterMutation({
    onSuccessCallback: () => {
      resetSignup();
      setTab('login');
    },
  });

  // Login Mutation Hook with Role-Based Redirection
  const loginMutation = useLoginMutation({
    onSuccessCallback: (data) => {
      resetLogin();
      onClose();

      // Role-Based Navigation
      if (data.user.role === 'ADMIN') {
        navigate(ADMIN_ROUTES.DASHBOARD);
      } else if (data.user.role === 'GUIDE') {
        navigate(GUIDE_ROUTES.DASHBOARD);
      } else {
        if (window.location.pathname === '/login') {
          navigate(PUBLIC_ROUTES.HOME);
        }
      }
    },
  });

  const isSubmitting = registerMutation.isPending || loginMutation.isPending;

  // Synchronize tab with defaultTab when drawer opens or defaultTab changes
  const [prevProps, setPrevProps] = useState({ isOpen, defaultTab });
  if (prevProps.isOpen !== isOpen || prevProps.defaultTab !== defaultTab) {
    setPrevProps({ isOpen, defaultTab });
    if (isOpen) {
      setTab(defaultTab);
    }
  }

  const handleTabSwitch = (newTab: 'login' | 'register') => {
    setTab(newTab);
  };

  const onLoginSubmit = (data: LoginSchemaInput) => {
    loginMutation.mutate({
      email: data.email,
      password: data.password,
    });
  };

  const onSignupSubmit = (data: RegisterUserSchemaInput) => {
    registerMutation.mutate(data);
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

            {/* Form Fields: Login vs Register */}
            {tab === 'login' ? (
              <form onSubmit={handleLoginSubmit(onLoginSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Email Address *
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    {...registerLogin('email')}
                    placeholder="guest@wayfarer.lk"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {loginErrors.email && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{loginErrors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="login-password" className="text-xs font-bold text-[#2C2823]">
                      Password *
                    </label>
                    <button
                      type="button"
                      className="text-xs font-semibold text-[#C4923E] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      {...registerLogin('password')}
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
                  {loginErrors.password && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{loginErrors.password.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 bg-[#C4923E] hover:bg-[#B3822E] active:scale-[0.99] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md shadow-[#C4923E]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    <>
                      <span>Sign In to Your Journey</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit(onSignupSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="reg-name" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    {...registerSignup('name')}
                    placeholder="e.g. Sachi Prabashana"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {signupErrors.name && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{signupErrors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-email" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    {...registerSignup('email')}
                    placeholder="guest@wayfarer.lk"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {signupErrors.email && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{signupErrors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-password" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      {...registerSignup('password')}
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
                  {signupErrors.password && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{signupErrors.password.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-phone" className="text-xs font-bold text-[#2C2823] mb-1.5 block">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    {...registerSignup('phone')}
                    placeholder="+94 77 123 4567"
                    className="w-full bg-[#F9F8F5] border border-[#E6E1D7] focus:border-[#C4923E] focus:bg-white text-xs font-medium text-[#1C3326] placeholder-[#9C9588] rounded-xl px-4 py-3 outline-none transition-all"
                  />
                  {signupErrors.phone && (
                    <p className="text-xs text-rose-500 mt-1 font-medium">{signupErrors.phone.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 bg-[#C4923E] hover:bg-[#B3822E] active:scale-[0.99] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md shadow-[#C4923E]/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating Account...</span>
                    </div>
                  ) : (
                    <>
                      <span>Create Your Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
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
