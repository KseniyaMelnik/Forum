import { Button, Card } from '@shared/ui';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="w-full flex items-center justify-center">
      <Card className="max-w-lg w-full text-center space-y-4">
        <h1 className="text-3xl font-bold">404 — Page not found</h1>
        <p className="text-gray-300">The page you are looking for doesn’t exist or was moved.</p>
        <div className="flex items-center justify-center">
          <Link to="/">
            <Button variant="secondary">Go to Home</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};
