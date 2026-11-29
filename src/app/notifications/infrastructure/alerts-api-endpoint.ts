import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {environment} from '../../../environments/environment';
import {Alert} from '../domain/model/alert.entity';
import {AlertResource, AlertsResponse} from './alerts-response';
import {AlertAssembler} from './alert-assembler';

/** /alerts of the organization of the token, most recent first. */
export class AlertsApiEndpoint extends BaseApiEndpoint<Alert, AlertResource, AlertsResponse, AlertAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderAlertsEndpointPath}`, new AlertAssembler());
  }

  /** PATCH /alerts/{id}/attention records the signed-in user as the one who attended the alert (US34). */
  attend(alertId: number): Observable<Alert> {
    return this.http.patch<AlertResource>(`${this.endpointUrl}/${alertId}/attention`, {}).pipe(
      map(r => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError('Failed to attend alert'))
    );
  }
}
