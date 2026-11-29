import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';
import {AlertKind, AlertSeverity, AlertStatus, EmailDeliveryStatus} from '../domain/model/alert.entity';

export interface AlertsResponse extends BaseResponse { alerts: AlertResource[]; }

export interface AlertResource extends BaseResource {
  id: number;
  organizationId: number;
  kind: AlertKind;
  severity: AlertSeverity;
  title: string;
  message: string;
  hvofSystemId: number | null;
  spraySessionId: number | null;
  faultCaseId: number | null;
  parameter: string | null;
  value: number | null;
  raisedAt: string;
  status: AlertStatus;
  attendedByUserId: number | null;
  attendedAt: string | null;
  escalatedAt: string | null;
  emailDeliveryStatus: EmailDeliveryStatus;
  emailRecipients: number;
}
