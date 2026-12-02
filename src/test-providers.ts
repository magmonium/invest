import { EnvironmentProviders, Provider, signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, withRouterConfig } from '@angular/router';
import { APP_CONTEXT_REF, AppContextRef, provideModalComponents } from '@magmonium/one';

// `provideMagWcConfig` supplies APP_CONTEXT_REF at runtime; specs mount
// Screens without it, so stand in a signed-out visitor.
const appContext: AppContextRef = {
  user: signal(undefined),
  isVisitor: signal(true),
  isUser: signal(false),
  isCollaborator: signal(false),
  isManager: signal(false),
};

const providers: (Provider | EnvironmentProviders)[] = [
  provideHttpClient(),
  provideHttpClientTesting(),
  provideRouter(
    [],
    withRouterConfig({ resolveNavigationPromiseOnError: true })
  ),
  provideModalComponents(),
  { provide: APP_CONTEXT_REF, useValue: appContext },
];

export default providers;
