import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {ErrorHandlingEnabledBaseType} from '../../shared/infrastructure/error-handling-enabled-base-type';
import {environment} from '../../../environments/environment';
import {UserPreferences} from '../domain/model/user-preferences.entity';
import {UpdateUserPreferencesRequest, UserPreferencesResource} from './user-preferences-response';

/** /users/me/preferences: a singleton per user, so it is not a collection endpoint. */
export class UserPreferencesApiEndpoint extends ErrorHandlingEnabledBaseType {
  readonly #url = `${environment.platformProviderApiBaseUrl}${environment.platformProviderUserPreferencesEndpointPath}`;

  constructor(private http: HttpClient) {
    super();
  }

  get(): Observable<UserPreferences> {
    return this.http.get<UserPreferencesResource>(this.#url).pipe(
      map(r => this.#toEntity(r)),
      catchError(this.handleError('Failed to fetch preferences'))
    );
  }

  update(preferences: UserPreferences): Observable<UserPreferences> {
    const body: UpdateUserPreferencesRequest = {
      temperatureUnit: preferences.temperatureUnit, pressureUnit: preferences.pressureUnit, flowUnit: preferences.flowUnit,
      alertsInApp: preferences.alertsInApp, alertsByEmail: preferences.alertsByEmail, minimumAlertSeverity: preferences.minimumAlertSeverity
    };
    return this.http.put<UserPreferencesResource>(this.#url, body).pipe(
      map(r => this.#toEntity(r)),
      catchError(this.handleError('Failed to update preferences'))
    );
  }

  #toEntity(r: UserPreferencesResource): UserPreferences {
    return new UserPreferences({
      userId: r.userId, temperatureUnit: r.temperatureUnit, pressureUnit: r.pressureUnit, flowUnit: r.flowUnit,
      alertsInApp: r.alertsInApp, alertsByEmail: r.alertsByEmail, minimumAlertSeverity: r.minimumAlertSeverity, persisted: r.persisted
    });
  }
}
