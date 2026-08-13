import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { Bot, ArrowRight, ShieldCheck, CheckCircle2, User } from 'lucide-react';
import { CamryLogo } from './CamryLogo';

interface LoginPageProps {
  onSignIn: (email: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSignIn }) => {
  const [emailInput, setEmailInput] = useState('Tobeamford@gmail.com');
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      onSignIn(emailInput || 'Tobeamford@gmail.com');
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] flex flex-col items-center justify-between p-6 font-sans relative overflow-hidden select-none">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" width="100%" height="100%">
          <defs>
            <pattern id="login-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" className="text-black" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#login-grid)" />
        </svg>
      </div>

      {/* Header Branding */}
      <header className="w-full max-w-6xl flex items-center justify-between relative z-10 pt-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-md bg-white border border-[#D6D3D1] flex items-center justify-center shadow-xs">
            <CamryLogo className="w-7 h-7" />
          </div>
          <div>
            <span className="font-sans font-bold text-base text-gray-900 tracking-tight block">
              Camry AI
            </span>
            <span className="text-[10px] text-[#78716C] font-mono tracking-widest uppercase block -mt-1">
              Agent Builder
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#E7E5E4] border border-[#D6D3D1] px-3 py-1.5 rounded-sm text-[#292524] text-xs font-semibold font-sans">
          <ShieldCheck className="w-3.5 h-3.5 text-[#57534E]" />
          <span>Enterprise OAuth Active</span>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="w-full max-w-md relative z-10 my-auto py-8">
        <div className="bg-white border border-[#D6D3D1] rounded-lg p-8 shadow-card relative overflow-hidden">
          {/* Top Decorative Pill */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-1.5 bg-[#E7E5E4] border border-[#D6D3D1] px-3 py-1 rounded-sm text-xs font-semibold text-[#292524] font-sans">
              <Bot className="w-3.5 h-3.5 text-[#57534E]" />
              <span>Sign in to access your Workspace</span>
            </div>
          </div>

          <div className="text-center mb-7">
            <h1 className="font-sans text-[22px] leading-[28px] font-semibold text-gray-900 tracking-tight mb-2">
              Welcome back
            </h1>
            <p className="text-xs text-[#57534E] leading-relaxed font-normal">
              Connect your Google Workspace account to design, manage, and deploy custom AI Agents and RAG workflows.
            </p>
          </div>

          {/* Primary Google Sign-In Button */}
          <div className="space-y-4">
            <button
              onClick={handleGoogleAuth}
              disabled={isLoading}
              className="w-full py-3.5 px-4 bg-white hover:bg-gray-50 border border-[#D6D3D1] hover:border-[#A8A29E] rounded-md text-sm font-semibold text-gray-800 font-sans transition-all shadow-xs flex items-center justify-center gap-3 cursor-pointer group hover:shadow-md"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-gray-400 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <Icon icon="logos:google-icon" className="w-5 h-5 shrink-0" />
                  <span>Sign in with Google</span>
                  <ArrowRight className="w-4 h-4 text-[#78716C] group-hover:text-gray-900 group-hover:translate-x-0.5 transition-all ml-auto" />
                </>
              )}
            </button>

            {/* Quick Demo User Option */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#D6D3D1]" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase">
                <span className="bg-white px-3 text-[#78716C] font-mono">Or quick account</span>
              </div>
            </div>

            <div className="bg-[#F5F5F4] border border-[#D6D3D1] rounded-md p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-md bg-[#0C0A09] text-white flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-gray-800 font-sans truncate">
                    Tobe Amford
                  </div>
                  <div className="text-[11px] text-[#78716C] font-mono truncate">
                    {emailInput}
                  </div>
                </div>
              </div>
              <button
                onClick={handleGoogleAuth}
                className="px-2.5 py-1 bg-[#0C0A09] text-white rounded-md text-xs font-semibold font-sans hover:bg-[#1C1917] transition-colors cursor-pointer shrink-0"
              >
                Continue
              </button>
            </div>
          </div>

          {/* Features list */}
          <div className="mt-8 pt-6 border-t border-[#E7E5E4] grid grid-cols-2 gap-3 text-[11px] text-[#57534E] font-medium font-sans">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
              <span>Multi-Folder Workspaces</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
              <span>Custom Tool calling</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
              <span>RAG Knowledge Bases</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0C0A09] shrink-0" />
              <span>Drag & Drop Canvas</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#78716C] text-center mt-6">
          By signing in, you accept our <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
        </p>
      </main>

      {/* Footer Branding */}
      <footer className="w-full max-w-6xl flex items-center justify-between text-[11px] text-[#78716C] font-mono relative z-10 pb-2">
        <span>© 2026 AI Studio. All rights reserved.</span>
        <span>Version 2.4.0 • Cloud Run Active</span>
      </footer>
    </div>
  );
};
