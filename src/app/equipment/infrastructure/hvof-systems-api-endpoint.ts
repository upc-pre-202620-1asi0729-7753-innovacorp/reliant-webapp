import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {HvofSystem, HvofSystemStatus} from '../domain/model/hvof-system.entity';
import {HvofSystemResource, HvofSystemsResponse} from './hvof-systems-response';
import {HvofSystemAssembler} from './hvof-system-assembler';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {environment} from '../../../environments/environment';

export class HvofSystemsApiEndpoint extends BaseApiEndpoint<HvofSystem, HvofSystemResource, HvofSystemsResponse, HvofSystemAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderHvofSystemsEndpointPath}`, new HvofSystemAssembler());
  }

  /** PATCH /hvof-systems/{id}/status: ACTIVE, MAINTENANCE or OUT_OF_SERVICE (US12). Telemetry is only accepted while ACTIVE. */
  changeStatus(hvofSystemId: number, status: HvofSystemStatus): Observable<HvofSystem> {
    return this.http.patch<HvofSystemResource>(`${this.endpointUrl}/${hvofSystemId}/status`, {status}).pipe(
      map(resource => this.assembler.toEntityFromResource(resource)),
      catchError(this.handleError('Failed to change HVOF system status'))
    );
  }
}
