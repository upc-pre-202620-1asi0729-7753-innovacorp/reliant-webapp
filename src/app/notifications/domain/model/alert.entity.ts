import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type AlertKind = 'PARAMETER_DEVIATION' | 'CRITICAL_FAULT' | 'RECURRING_PATTERN' | 'RECIPE_MISMATCH' | 'UNASSIGNED_SESSION' | 'PREMATURE_FAILURE';
export type AlertSeverity = 'WARNING' | 'CRITICAL';
export type AlertStatus = 'GENERATED' | 'ATTENDED' | 'ESCALATED';
export type EmailDeliveryStatus = 'NOT_REQUESTED' | 'SENT' | 'FAILED';

/** An alert raised by the platform from a deviation, fault case, recurring pattern, recipe mismatch, unassigned session or premature failure. */
export class Alert implements BaseEntity {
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

  constructor(props: {
    id: number; organizationId: number; kind: AlertKind; severity: AlertSeverity; title: string; message: string; hvofSystemId: number | null;
    spraySessionId: number | null; faultCaseId: number | null; parameter: string | null; value: number | null; raisedAt: string; status: AlertStatus;
    attendedByUserId: number | null; attendedAt: string | null; escalatedAt: string | null; emailDeliveryStatus: EmailDeliveryStatus; emailRecipients: number;
  }) {
    this.id = props.id;
    this.organizationId = props.organizationId;
    this.kind = props.kind;
    this.severity = props.severity;
    this.title = props.title;
    this.message = props.message;
    this.hvofSystemId = props.hvofSystemId;
    this.spraySessionId = props.spraySessionId;
    this.faultCaseId = props.faultCaseId;
    this.parameter = props.parameter;
    this.value = props.value;
    this.raisedAt = props.raisedAt;
    this.status = props.status;
    this.attendedByUserId = props.attendedByUserId;
    this.attendedAt = props.attendedAt;
    this.escalatedAt = props.escalatedAt;
    this.emailDeliveryStatus = props.emailDeliveryStatus;
    this.emailRecipients = props.emailRecipients;
  }

  get isPending(): boolean {
    return this.status !== 'ATTENDED';
  }

  get isCritical(): boolean {
    return this.severity === 'CRITICAL';
  }

  /** Where the alert points to in the web app, when it has a subject. */
  get link(): string[] | null {
    if (this.faultCaseId) return ['/fault-diagnosis/fault-cases', String(this.faultCaseId)];
    if (this.spraySessionId) return ['/process-monitoring/spray-sessions', String(this.spraySessionId)];
    if (this.hvofSystemId) return ['/equipment/hvof-systems', String(this.hvofSystemId)];
    return null;
  }
}
