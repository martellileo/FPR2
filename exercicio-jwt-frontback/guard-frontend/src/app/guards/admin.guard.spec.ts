import { TestBed } from '@angular/core/testing';
import { Router, UrlTree, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { UserRole } from '../model/user.model';
import { UserService } from '../services/user.service';
import { adminGuard } from './admin.guard';

describe('adminGuard', () => {
  const userServiceStub = {
    isAuthenticated: vi.fn(),
    hasRole: vi.fn(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: UserService, useValue: userServiceStub },
      ],
    });
  });

  it('redirects unauthenticated users to login', () => {
    userServiceStub.isAuthenticated.mockReturnValue(false);

    const result = TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never));

    expect(result instanceof UrlTree).toBe(true);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/login');
  });

  it('redirects authenticated non-admin users to protected page', () => {
    userServiceStub.isAuthenticated.mockReturnValue(true);
    userServiceStub.hasRole.mockReturnValue(false);

    const result = TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never));

    expect(result instanceof UrlTree).toBe(true);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/protegida');
  });

  it('allows admin users', () => {
    userServiceStub.isAuthenticated.mockReturnValue(true);
    userServiceStub.hasRole.mockReturnValue(true);

    const result = TestBed.runInInjectionContext(() => adminGuard({} as never, {} as never));

    expect(result).toBe(true);
    expect(userServiceStub.hasRole).toHaveBeenCalledWith(UserRole.ADMIN);
  });
});