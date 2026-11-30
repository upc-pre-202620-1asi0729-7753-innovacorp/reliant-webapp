import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Alert} from '../domain/model/alert.entity';
import {AlertResource, AlertsResponse} from './alerts-response';

export class AlertAssembler implements BaseAssembler<Alert, AlertResource, AlertsResponse> {
  toEntitiesFromResponse(response: AlertsResponse): Alert[] {
    return response.alerts.map(r => this.toEntityFromResource(r));
  }

  toEntityFromResource(r: AlertResource): Alert {
    return new Alert({
      id: r.id, organizationId: r.organizationId, kind: r.kind, severity: r.severity, title: r.title, message: r.message,
      hvofSystemId: r.hvofSystemId ?? null, spraySessionId: r.spraySessionId ?? null, faultCaseId: r.faultCaseId ?? null,
      parameter: r.parameter ?? null, value: r.value ?? null, raisedAt: r.raisedAt, status: r.status,
      attendedByUserId: r.attendedByUserId ?? null, attendedAt: r.attendedAt ?? null, escalatedAt: r.escalatedAt ?? null,
      emailDeliveryStatus: r.emailDeliveryStatus ?? 'NOT_REQUESTED', emailRecipients: r.emailRecipients ?? 0
    });
  }

  toResourceFromEntity(e: Alert): AlertResource {
    return {...e} as AlertResource;
  }
}
