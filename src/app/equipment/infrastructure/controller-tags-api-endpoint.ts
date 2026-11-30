import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {ErrorHandlingEnabledBaseType} from '../../shared/infrastructure/error-handling-enabled-base-type';
import {environment} from '../../../environments/environment';
import {ControllerTag, ImportedTag, TagMapping} from '../domain/model/controller-tag.entity';
import {ControllerTagResource} from './controller-tags-response';
import {ControllerTagAssembler} from './controller-tag-assembler';

/** Tags live under their controller: /hvof-systems/{id}/controllers/{controllerId}/tags. */
export class ControllerTagsApiEndpoint extends ErrorHandlingEnabledBaseType {
  readonly #assembler = new ControllerTagAssembler();
  readonly #systemsUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderHvofSystemsEndpointPath}`;

  constructor(private readonly http: HttpClient) {
    super();
  }

  #url(hvofSystemId: number, controllerId: number): string {
    return `${this.#systemsUrl}/${hvofSystemId}/controllers/${controllerId}/tags`;
  }

  getAll(hvofSystemId: number, controllerId: number): Observable<ControllerTag[]> {
    return this.http.get<ControllerTagResource[]>(this.#url(hvofSystemId, controllerId)).pipe(
      map(resources => resources.map(r => this.#assembler.toEntityFromResource(r))),
      catchError(this.handleError('Failed to fetch controller tags'))
    );
  }

  /** POST .../tags/import: the platform normalizes the data types and proposes a role per tag (US10). */
  import(hvofSystemId: number, controllerId: number, tags: ImportedTag[]): Observable<ControllerTag[]> {
    return this.http.post<ControllerTagResource[]>(`${this.#url(hvofSystemId, controllerId)}/import`, {tags}).pipe(
      map(resources => resources.map(r => this.#assembler.toEntityFromResource(r))),
      catchError(this.handleError('Failed to import controller tags'))
    );
  }

  /** PATCH .../tags/{tagId}/mapping confirms or corrects the mapping (US11). */
  confirmMapping(hvofSystemId: number, controllerId: number, tagId: number, mapping: TagMapping): Observable<ControllerTag> {
    return this.http.patch<ControllerTagResource>(`${this.#url(hvofSystemId, controllerId)}/${tagId}/mapping`, mapping).pipe(
      map(r => this.#assembler.toEntityFromResource(r)),
      catchError(this.handleError('Failed to confirm tag mapping'))
    );
  }
}
