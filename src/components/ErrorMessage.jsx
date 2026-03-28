import { AlertCircle, RefreshCcw } from 'lucide-react';

const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-4 py-16 text-center animate-fade-in">
    <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
      <AlertCircle className="text-red-500" size={32} />
    </div>
    <div>
      <h3 className="font-semibold text-gray-900 dark:text-white">Oops, an error occurred</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs">{message}</p>
    </div>
    {onRetry && (
      <button onClick={onRetry} className="btn-primary">
        <RefreshCcw size={16} />
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;
