'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/dashboard/Sidebar';
import Loader from '@/components/ui/Loader';

/**
 * DashboardLayout – wraps all teacher/principal pages.
 * Guards authentication and role access.
 * @param {string} requiredRole – 'teacher' | 'principal'
 */
export default function DashboardLayout({ children, requiredRole }) {
  const { isAuthenticated, user, loading } = useAuth();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }
    if (requiredRole && user?.role !== requiredRole) {
      router.replace(user?.role === 'teacher' ? '/teacher/dashboard' : '/principal/dashboard');
    }
  }, [isAuthenticated, user, loading, requiredRole, router]);

  if (loading || !isAuthenticated || (requiredRole && user?.role !== requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-surface-950 overflow-x-hidden">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <motion.main
        initial={false}
        animate={{ marginLeft: collapsed ? 72 : 260 }}
        transition={{ type: 'spring', damping: 24, stiffness: 300 }}
        className="flex-1 min-h-screen max-lg:!ml-0 flex flex-col"
      >
        <div className="page-container pt-20 lg:pt-8 w-full max-w-full overflow-hidden">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
