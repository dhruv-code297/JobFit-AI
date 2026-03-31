import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Info, X, XCircle } from 'lucide-react';

export const Toast = ({ id, message, type, onRemove }) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
  };

  const colors = {
    success: 'bg-green-600 text-green-100',
    error: 'bg-red-600 text-red-100',
    info: 'bg-blue-600 text-blue-100',
    warning: 'bg-yellow-600 text-yellow-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${colors[type]} px-4 py-3 rounded-lg flex items-center justify-between gap-3 shadow-lg`}
    >
      <div className="flex items-center gap-3">
        {icons[type]}
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={() => onRemove(id)}
        className="rounded p-1/2 hover:bg-black/15"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 flex items-center gap-2';

  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105',
    secondary: 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-100 border border-slate-600/50 backdrop-blur',
    ghost: 'hover:bg-white/10 text-slate-100',
    outline: 'border border-slate-600 text-slate-100 hover:bg-slate-900/50',
  };

  const sizes = {
    xs: 'px-3 py-1 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" /> : null}
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', ...props }) => (
  <div className={`glass p-6 rounded-2xl ${className}`} {...props}>
    {children}
  </div>
);

export const Badge = ({ children, variant = 'blue', className = '' }) => {
  const colors = {
    blue: 'bg-blue-900/30 text-blue-300 border-blue-700/30',
    green: 'bg-green-900/30 text-green-300 border-green-700/30',
    red: 'bg-red-900/30 text-red-300 border-red-700/30',
    yellow: 'bg-yellow-900/30 text-yellow-300 border-yellow-700/30',
    purple: 'bg-purple-900/30 text-purple-300 border-purple-700/30',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm border ${colors[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const Skeleton = ({ width = 'w-full', height = 'h-4' }) => (
  <div className={`${width} ${height} skeleton rounded-lg`} />
);

export const Spinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className={`${sizes[size]} animate-spin rounded-full border-2 border-slate-700 border-t-blue-500`} />
  );
};
