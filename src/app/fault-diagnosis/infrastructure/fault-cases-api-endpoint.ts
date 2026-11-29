import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {environment} from '../../../environments/environment';
import {FaultCase, FaultFrequencyEntry} from '../domain/model/fault-case.entity';
import {FaultCaseResource, FaultCasesResponse} from './fault-cases-response';
import {FaultCaseAssembler} from './fault-case-assembler';

export class FaultCasesApiEndpoint extends BaseApiEndpoint<FaultCase, FaultCaseResource, FaultCasesResponse, FaultCaseAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderFaultCasesEndpointPath}`, new FaultCaseAssembler());
  }

  acknowledge(faultCaseId: number): Observable<FaultCase> {
    return this.http.patch<FaultCaseResource>(`${this.endpointUrl}/${faultCaseId}/acknowledgement`, {}).pipe(
      map(r => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError('Failed to acknowledge fault case'))
    );
  }

  resolve(faultCaseId: number, resolutionNotes: string): Observable<FaultCase> {
    return this.http.patch<FaultCaseResource>(`${this.endpointUrl}/${faultCaseId}/resolution`, {resolutionNotes}).pipe(
      map(r => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError('Failed to resolve fault case'))
    );
  }

  /** GET /fault-cases/frequency?from&to (epoch millis): cases per system, parameter and band (US38). */
  getFrequency(from?: number | null, to?: number | null): Observable<FaultFrequencyEntry[]> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    return this.http.get<FaultFrequencyEntry[]>(`${this.endpointUrl}/frequency`, {params}).pipe(
      map(entries => entries.map(e => ({...e, band: e.band.toLowerCase() as FaultFrequencyEntry['band']}))),
      catchError(this.handleError('Failed to fetch fault frequency'))
    );
  }

  /** GET /fault-cases/recurring-patterns?days&threshold: the patterns that reached the recurrence threshold (US29). */
  getRecurringPatterns(days = 30, threshold = 3): Observable<FaultFrequencyEntry[]> {
    const params = new HttpParams().set('days', days).set('threshold', threshold);
    return this.http.get<FaultFrequencyEntry[]>(`${this.endpointUrl}/recurring-patterns`, {params}).pipe(
      map(entries => entries.map(e => ({...e, band: e.band.toLowerCase() as FaultFrequencyEntry['band']}))),
      catchError(this.handleError('Failed to fetch recurring patterns'))
    );
  }
}
