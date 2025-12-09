import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { Toaster } from '../components/ui/toast';
import { Button } from '../components/ui/button';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto px-4">
          <nav className="h-12 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-semibold uppercase tracking-wider text-[var(--color-amber)] hover:text-[var(--color-amber)]"
              >
                [TASKS]
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/tasks"
                    className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] [&.active]:text-[var(--color-amber)]"
                  >
                    Dashboard
                  </Link>
                  <div className="h-4 w-px bg-[var(--color-border)]" />
                  <span className="text-xs text-[var(--color-text-muted)] uppercase">
                    {user?.username || user?.email}
                  </span>
                  <Button
                    onClick={logout}
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] [&.active]:text-[var(--color-amber)]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] [&.active]:text-[var(--color-amber)]"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="w-full max-w-6xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-[var(--color-border)] py-3">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)]">
            <span>TASK MANAGER</span>
            <span className="flex items-center gap-2">
              <span className="text-[var(--color-cyan)]">◆</span>
              <a
                href="https://github.com/mtswr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-amber)] transition-colors"
              >
                GitHub
              </a>
            </span>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
