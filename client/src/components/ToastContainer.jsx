import { AnimatePresence } from 'framer-motion';
import { useToastContext } from '../context/ToastContext';
import { Toast } from './UI';

export const ToastContainer = () => {
  const { toasts, removeToast } = useToastContext();

  return (
    <div className="fixed top-6 right-6 z-[9999] space-y-3">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onRemove={removeToast}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
