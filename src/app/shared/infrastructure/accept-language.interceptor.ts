import { HttpInterceptorFn } from '@angular/common/http';

const LANG_KEY = 'reliant.lang';

/**
 * Sends the language the user picked in the UI as the `Accept-Language` header, so the platform localizes
 * its RFC 9457 problem details (validation guards, conflicts, not-found) in that same language.
 * The language is read from the same storage key the language switcher writes, without injecting
 * the TranslateService: its loader also goes through this interceptor while the service is being created.
 */
export const acceptLanguageInterceptor: HttpInterceptorFn = (request, next) => {
  const language = localStorage.getItem(LANG_KEY) ?? 'en';
  return next(request.clone({ headers: request.headers.set('Accept-Language', language) }));
};
