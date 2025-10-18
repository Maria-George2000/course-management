import { TestBed } from '@angular/core/testing';
import { LoginService } from './login.service';

describe('LoginService', () => {
  let service: LoginService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginService);
    localStorage.clear();
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('login() should store token and set isLoggedIn$', (done) => {
    service.token = 'test-token';
    service.login();

    expect(localStorage.getItem('storage-key')).toBe('test-token');

    service.isLoggedIn$.subscribe((loggedIn) => {
      expect(loggedIn).toBeTrue();
      done();
    });
  });
});
