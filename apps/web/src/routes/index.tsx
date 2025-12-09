import { createFileRoute, Link } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[calc(100vh-12rem)] w-full flex items-center justify-center">
      <div className="space-y-8 text-center max-w-2xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] tracking-tight">
          <span className="text-[var(--color-amber)]">[</span>
          TASK
          <span className="text-[var(--color-amber)]">]</span>
          <span className="text-[var(--color-text-muted)]">.MANAGER</span>
        </h1>

        <div className="flex items-center justify-center gap-4">
          {isAuthenticated ? (
            <Link to="/tasks">
              <Button size="lg">Go to Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="lg">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="lg">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
