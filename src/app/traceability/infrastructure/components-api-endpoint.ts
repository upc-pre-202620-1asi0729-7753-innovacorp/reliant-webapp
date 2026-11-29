import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {RecoveredComponent} from '../domain/model/component.entity';
import {ComponentResource, ComponentsResponse} from './components-response';
import {ComponentAssembler} from './component-assembler';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {environment} from '../../../environments/environment';
import {FieldReturn, PcrComplianceEntry, PcrComplianceGrouping} from '../domain/model/field-return.entity';
import {Recuperation} from '../domain/model/recuperation.entity';
import {ComponentHistoryResource, FieldReturnResource, RegisterFieldReturnRequest} from './field-returns-response';
import {FieldReturnAssembler} from './field-return-assembler';
import {RecuperationAssembler} from './recuperation-assembler';

export interface ComponentHistory {
  component: RecoveredComponent;
  recuperations: Recuperation[];
  fieldReturns: FieldReturn[];
}

/** /components and its sub-resources: history and field returns; plus /pcr-compliance (US17, US39–US43). */
export class ComponentsApiEndpoint extends BaseApiEndpoint<RecoveredComponent, ComponentResource, ComponentsResponse, ComponentAssembler> {
  readonly #fieldReturnAssembler = new FieldReturnAssembler();
  readonly #recuperationAssembler = new RecuperationAssembler();

  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderComponentsEndpointPath}`, new ComponentAssembler());
  }

  /** GET /components/{id}/history: recuperations (with linked sessions) and field returns, oldest first. */
  getHistory(componentId: number): Observable<ComponentHistory> {
    return this.http.get<ComponentHistoryResource>(`${this.endpointUrl}/${componentId}/history`).pipe(
      map(r => ({
        component: this.assembler.toEntityFromResource(r.component),
        recuperations: (r.recuperations ?? []).map(x => this.#recuperationAssembler.toEntityFromResource(x)),
        fieldReturns: (r.fieldReturns ?? []).map(x => this.#fieldReturnAssembler.toEntityFromResource(x))
      })),
      catchError(this.handleError('Failed to fetch component history'))
    );
  }

  getFieldReturns(componentId: number): Observable<FieldReturn[]> {
    return this.http.get<FieldReturnResource[]>(`${this.endpointUrl}/${componentId}/field-returns`).pipe(
      map(resources => resources.map(r => this.#fieldReturnAssembler.toEntityFromResource(r))),
      catchError(this.handleError('Failed to fetch field returns'))
    );
  }

  /** POST /components/{id}/field-returns: the platform computes the service life and the PCR outcome. */
  registerFieldReturn(componentId: number, request: RegisterFieldReturnRequest): Observable<FieldReturn> {
    return this.http.post<FieldReturnResource>(`${this.endpointUrl}/${componentId}/field-returns`, request).pipe(
      map(r => this.#fieldReturnAssembler.toEntityFromResource(r)),
      catchError(this.handleError('Failed to register field return'))
    );
  }

  getPcrCompliance(groupBy: PcrComplianceGrouping, from?: string | null, to?: string | null): Observable<PcrComplianceEntry[]> {
    let params = new HttpParams().set('groupBy', groupBy);
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    const url = `${environment.platformProviderApiBaseUrl}${environment.platformProviderPcrComplianceEndpointPath}`;
    return this.http.get<PcrComplianceEntry[]>(url, {params}).pipe(
      catchError(this.handleError('Failed to fetch PCR compliance'))
    );
  }
}
