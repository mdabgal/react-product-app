import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-purple-600">404</h1>
      <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
        Page Not Found
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-700"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;