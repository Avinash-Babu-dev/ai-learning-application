import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, GraduationCap, ArrowRight, CheckCircle, Sparkles, BookOpen, Brain, Lightbulb } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import CartoonMouse from '../../components/auth/CartoonMouse';

const RegisterPage = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [mouseState, setMouseState] = useState('neutral');
  const [mouseMessage, setMouseMessage] = useState('Welcome! Let\'s create your account! 🎓');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  // Detect typing
  useEffect(() => {
    const hasInput = Object.values(form).some(val => val.length > 0);
    if (hasInput) {
      setMouseState('typing');
      setMouseMessage('Looking good! Keep going... ✍️');
    } else {
      setMouseState('neutral');
      setMouseMessage('Welcome! Let\'s create your account! 🎓');
    }
  }, [form]);

  const validate = () => {
    const errs = {};
    if (!form.username || form.username.length < 3) errs.username = 'Username must be at least 3 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setMouseState('sad');
      setMouseMessage('Oops! Please fix the errors above! 😅');
      setTimeout(() => {
        setMouseState('typing');
        setMouseMessage('You can do it! 💪');
      }, 3000);
      return;
    }
    setErrors({});
    setLoading(true);
    setMouseState('loading');
    setMouseMessage('Creating your account... 🚀');
    
    try {
      await register(form.username, form.email, form.password);
      setMouseState('success');
      setMouseMessage('Awesome! Account created! Now let\'s login! 🎉');
      toast.success('Account created! Please login to continue 🎉');
      
      // Wait for celebration animation
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error('Registration error:', err);
      setMouseState('sad');
      setMouseMessage('Oops! Something went wrong. Try again! 😢');
      toast.error(err?.message || 'Registration failed. Please try again.');
      
      // Reset to neutral after 3 seconds
      setTimeout(() => {
        setMouseState('neutral');
        setMouseMessage('Don\'t give up! Try again! 💪');
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'username', label: 'Username', icon: User, type: 'text', placeholder: 'yourname' },
    { key: 'email', label: 'Email address', icon: Mail, type: 'email', placeholder: 'you@example.com' },
    { key: 'password', label: 'Password', icon: Lock, type: showPassword ? 'text' : 'password', placeholder: 'Min. 6 characters' },
    { key: 'confirm', label: 'Confirm Password', icon: CheckCircle, type: showPassword ? 'text' : 'password', placeholder: 'Repeat password' },
  ];

  // Floating icons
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
        className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"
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

        {/* Right side - Register Form */}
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
            <h1 className="text-3xl font-bold text-white mb-1">Create account</h1>
            <p className="text-violet-200/70 text-sm">Start your AI-powered learning journey</p>
          </div>

          {/* Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
          >
            {/* Title - Desktop */}
            <div className="hidden lg:block mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
              <p className="text-violet-200/70 text-sm">Start your AI-powered learning journey</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {fields.map(({ key, label, icon: Icon, type, placeholder }, index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <label className="block text-sm font-semibold text-white/90 mb-1.5">{label}</label>
                  <div className="relative group">
                    <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-violet-400 transition-colors" />
                    <input
                      type={type}
                      value={form[key]}
                      onChange={handleChange(key)}
                      placeholder={placeholder}
                      className={`w-full pl-11 pr-${(key === 'password' || key === 'confirm') ? '11' : '4'} py-3 bg-white/10 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white/15 transition-all text-sm
                        ${errors[key] ? 'border-red-400 shake' : 'border-white/20 focus:border-violet-400'}`}
                    />
                    {(key === 'password' || key === 'confirm') && (
                      <motion.button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </motion.button>
                    )}
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 to-indigo-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  {errors[key] && (
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-1 text-xs text-red-300"
                    >
                      {errors[key]}
                    </motion.p>
                  )}
                </motion.div>
              ))}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: loading ? 1 : 1.02, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)' }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden group"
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
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create account</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center text-sm text-white/50 mt-6"
            >
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-violet-300 font-semibold hover:text-white transition-colors inline-flex items-center gap-1 group"
              >
                Sign in
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
