import React from 'react';
import { Outlet } from 'react-router-dom';
import { PublicHeader } from '@/components/common/PublicHeader.tsx';
import { PublicFooter } from '@/components/common/PublicFooter.tsx';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#171c19] flex flex-col font-sans selection:bg-[#c59e4b] selection:text-[#0c261e]">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
};
