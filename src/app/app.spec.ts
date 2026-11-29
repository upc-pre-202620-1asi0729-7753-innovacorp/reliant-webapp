import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { App } from './app';
import { SIGN_IN_PORT } from './iam/infrastructure/sign-in.port';
import { SignInApiEndpoint } from './iam/infrastructure/sign-in-api-endpoint';
import { SIGN_UP_PORT } from './iam/infrastructure/sign-up.port';
import { SignUpApiEndpoint } from './iam/infrastructure/sign-up-api-endpoint';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService(),
        {provide: SIGN_IN_PORT, useClass: SignInApiEndpoint},
        {provide: SIGN_UP_PORT, useClass: SignUpApiEndpoint}
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
