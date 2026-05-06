'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogIn, Radio } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { loginSchema } from '@/utils/schemas';
import { useAuth } from '@/context/AuthContext';
import { roleRedirect } from '@/utils/helpers';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function LoginForm() {
  const { login } = useAuth();
  const router     = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const user = await login(values);
      toast.success(`Welcome back, ${user.name || user.email}!`);
      router.replace(roleRedirect(user.role));
    } catch (err) {
      const message = err?.response?.data?.message || 'Invalid credentials. Please try again.';
      setError('root', { message });
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-800 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] mb-4">
            <Radio size={28} className="text-brand-500" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">EduBroadcast</h1>
          <p className="text-sm text-surface-400 mt-1">Content Broadcasting System</p>
        </div>

        {/* Form Card */}
        <div className="glass p-8">
          <h2 className="text-xl font-semibold text-white mb-1">Welcome back</h2>
          <p className="text-sm text-surface-400 mb-6">Sign in to your account to continue</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {errors.root && (
              <div className="p-3 rounded-lg bg-danger-500/10 border border-danger-500/20 text-sm text-danger-400">
                {errors.root.message}
              </div>
            )}

            <Input
              label="Email Address"
              type="email"
              required
              placeholder="you@school.edu"
              error={errors.email?.message}
              autoComplete="email"
              {...register('email')}
            />

            <Input
              label="Password"
              type="password"
              required
              placeholder="••••••••"
              error={errors.password?.message}
              autoComplete="current-password"
              {...register('password')}
            />

            <Button type="submit" loading={loading} className="w-full" size="lg">
              <LogIn size={18} />
              Sign In
            </Button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-8 pt-6 border-t border-surface-800">
            <p className="text-xs font-semibold text-surface-300 mb-2 uppercase tracking-wider">Demo Credentials</p>
            <div className="space-y-1.5 text-xs text-surface-400 font-mono">
              <p><span className="text-surface-500">Teacher:</span> teacher@school.edu / password123</p>
              <p><span className="text-surface-500">Principal:</span> principal@school.edu / password123</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
