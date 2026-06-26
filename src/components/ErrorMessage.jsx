const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="text-center">
        <h2 className="text-red-500 text-2xl font-bold">
          {message}
        </h2>

        <p className="text-gray-500 mt-2">
          Something went wrong. Please try again.
        </p>

        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;