import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Alert} from '../domain/model/alert.entity';
import {AlertsApiEndpoint} from './alerts-api-endpoint';

@Injectable({providedIn: 'root'})
export class NotificationsApi extends BaseApi {
  readonly #alertsEndpoint = new AlertsApiEndpoint(this.http);

  getAlerts(): Observable<Alert[]> {
    return this.#alertsEndpoint.getAll();
  }

  attendAlert(id: number): Observable<Alert> {
    return this.#alertsEndpoint.attend(id);
  }
}
