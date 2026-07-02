import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, GraduationCap, ArrowRight, Sparkles, BookOpen, Brain, Lightbulb } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import CartoonMouse from '../../components/auth/CartoonMouse';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [mouseState, setMouseState] = useState('neutral');
  const [mouseMessage, setMouseMessage] = useState('Hey! Please sign up first if you are new! 👋');
  const { login } = useAuth();
  const navigate = useNavigate();

  // Detect typing
  useEffect(() => {
    if (email || password) {
      setMouseState('typing');
      setMouseMessage('I\'m watching you type... 👀');
    } else {
      setMouseState('neutral');
      setMouseMessage('Hey! Please sign up first if you are new! 👋');
    }
  }, [email, password]);

  const validate = () => {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Invalid email format';
    if (!password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setMouseState('loading');
    setMouseMessage('Let me check your credentials... 🔍');
    
    try {
      const result = await login(email, password);
      console.log('Login result:', result);
      
      if (localStorage.getItem('token')) {
        setMouseState('success');
        setMouseMessage('Great! Welcome back! 🎉');
        toast.success('Welcome back! 🎉');
        
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        throw new Error('Login failed - no authentication token');
      }
    } catch (err) {
      console.error('Login error:', err);
      setMouseState('sad');
      setMouseMessage('Oops! Something went wrong. Try again! 😢');
      toast.error(err?.message || 'Login failed. Please check your credentials.');
      
      setTimeout(() => {
        setMouseState('neutral');
        setMouseMessage('Don\'t worry, try again! 💪');
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const floatingIcons = [
    { Icon: BookOpen, delay: 0, x: '10%', y: '20%' },
    { Icon: Brain, delay: 0.5, x: '85%', y: '15%' },
    { Icon: Lightbulb, delay: 1, x: '15%', y: '75%' },
    { Icon: Sparkles, delay: 1.5, x: '80%', y: '70%' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-indigo-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />

      {/* Floating study icons */}
      {floatingIcons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay,
            ease: 'easeInOut',
          }}
          className="absolute text-white/20"
          style={{ left: x, top: y }}
        >
          <Icon size={32} />
        </motion.div>
      ))}

      {/* Main container - Split layout */}
      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left side - Cartoon Mouse Guide */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col items-center justify-center"
        >
          <CartoonMouse state={mouseState} message={mouseMessage} />
          
          {/* Fun facts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 space-y-3"
          >
            <div className="flex items-center gap-3 text-white/70">
              <div className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
              <p className="text-sm">AI-powered learning assistant</p>
            </div>
            <div className="flex items-center gap-3 text-white/70">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
              <p className="text-sm">Smart flashcards & quizzes</p>
            </div>
            <div className="flex items-center gap-3 text-white/70">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
              <p className="text-sm">Personalized study plans</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          {/* Logo - Mobile only */}
          <div className="text-center mb-8 lg:hidden">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, delay: 0.1 }}
              className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400 to-indigo-500 items-center justify-center mb-4 shadow-2xl shadow-violet-500/40"
            >
              <GraduationCap size={30} className="text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-1">Welcome back</h1>
            <p className="text-violet-200/70 text-sm">Sign in to continue your learning journey</p>
          </div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
          >
            {/* Title - Desktop */}
            <div className="hidden lg:block mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
              <p className="text-violet-200/70 text-sm">Sign in to continue your learning journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-semibold text-white/90 mb-2">Email address</label>
                <div className="relative group">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-violet-400 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full pl-11 pr-4 py-3 bg-white/10 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white/15 transition-all text-sm
                      ${errors.email ? 'border-red-400 shake' : 'border-white/20 focus:border-violet-400'}`}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 to-indigo-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mt-1 text-xs text-red-300"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </motion.div>

              {/* Password */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-sm font-semibold text-white/90 mb-2">Password</label>
                <div className="relative group">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-violet-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password"
                    className={`w-full pl-11 pr-11 py-3 bg-white/10 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white/15 transition-all text-sm
                      ${errors.password ? 'border-red-400 shake' : 'border-white/20 focus:border-violet-400'}`}
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </motion.button>
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 to-indigo-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                {errors.password && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mt-1 text-xs text-red-300"
                  >
                    {errors.password}
                  </motion.p>
                )}
              </motion.div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: loading ? 1 : 1.02, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)' }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-3.5 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Sparkles size={18} />
                    </motion.div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center text-sm text-white/50 mt-6"
            >
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-violet-300 font-semibold hover:text-white transition-colors inline-flex items-center gap-1 group"
              >
                Create one
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
