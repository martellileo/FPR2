import { routes } from './app.routes';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

describe('app routes', () => {
  it('keeps the public page without guards', () => {
    const publicRoute = routes.find((route) => route.path === 'publico');

    expect(publicRoute).toBeDefined();
    expect(publicRoute?.canActivate).toBeUndefined();
  });

  it('protects the protected page with the auth guard', () => {
    const protectedRoute = routes.find((route) => route.path === 'protegida');

    expect(protectedRoute?.canActivate?.[0]).toBe(authGuard);
  });

  it('protects the admin page with the admin guard', () => {
    const adminRoute = routes.find((route) => route.path === 'administrativa');

    expect(adminRoute?.canActivate?.[0]).toBe(adminGuard);
  });
});