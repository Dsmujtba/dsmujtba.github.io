import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold text-primary">404</span>
          </div>
        </div>
        <h1 className="mb-4 text-4xl font-bold text-premium-primary">Page Not Found</h1>
        <p className="mb-8 text-xl text-premium-secondary max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a 
          href="/" 
          className="inline-flex items-center btn-primary magnetic group"
        >
          <Home className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          Return Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
