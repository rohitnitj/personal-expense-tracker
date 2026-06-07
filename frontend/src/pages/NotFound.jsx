import { Link } from 'react-router-dom';
import { HiOutlineHome } from 'react-icons/hi2';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
      <div className="text-center animate-fade-in">
        <h1
          className="text-8xl font-bold tracking-tighter bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text"
          style={{ WebkitTextFillColor: 'transparent' }}
        >
          404
        </h1>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-4">
          Page not found
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link
          to="/"
          className="btn btn-primary mt-8 inline-flex"
          id="go-home-btn"
        >
          <HiOutlineHome className="w-5 h-5" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
