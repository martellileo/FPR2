import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { vi } from 'vitest';
import { UserService } from '../services/user.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  const userServiceStub = {
    getToken: vi.fn(),
  };

  let httpClient: HttpClient;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: UserService, useValue: userServiceStub },
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    httpClient = TestBed.inject(HttpClient);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('sends the JWT in the Authorization header', () => {
    userServiceStub.getToken.mockReturnValue('jwt-token');

    httpClient.get('/api/teste').subscribe();

    const request = httpTestingController.expectOne('/api/teste');
    expect(request.request.headers.get('Authorization')).toBe('Bearer jwt-token');
    request.flush({});
  });

  it('keeps requests untouched when there is no token', () => {
    userServiceStub.getToken.mockReturnValue(null);

    httpClient.get('/api/teste-sem-token').subscribe();

    const request = httpTestingController.expectOne('/api/teste-sem-token');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({});
  });
});