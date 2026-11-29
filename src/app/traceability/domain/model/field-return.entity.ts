import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type PcrOutcome = 'ACHIEVED' | 'PREMATURE_FAILURE' | 'NOT_EVALUABLE';

/** A component that came back from the field: hours served against the PCR target of its recuperation (US40, US42, US43). */
export class FieldReturn implements BaseEntity {
  id: number;
  componentId: number;
  customerId: number;
  recuperationId: number | null;
  supplierOrganizationId: number;
  assetOwnerOrganizationId: number | null;
  returnedAt: string;
  hourmeterAtDelivery: number | null;
  hourmeterAtReturn: number;
  serviceLifeHours: number | null;
  pcrTargetHours: number | null;
  pcrOutcome: PcrOutcome;
  reason: string;
  originSpraySessionIds: number[];

  constructor(props: {
    id: number; componentId: number; customerId: number; recuperationId: number | null; supplierOrganizationId: number; assetOwnerOrganizationId: number | null;
    returnedAt: string; hourmeterAtDelivery: number | null; hourmeterAtReturn: number; serviceLifeHours: number | null; pcrTargetHours: number | null;
    pcrOutcome: PcrOutcome; reason: string; originSpraySessionIds: number[];
  }) {
    this.id = props.id;
    this.componentId = props.componentId;
    this.customerId = props.customerId;
    this.recuperationId = props.recuperationId;
    this.supplierOrganizationId = props.supplierOrganizationId;
    this.assetOwnerOrganizationId = props.assetOwnerOrganizationId;
    this.returnedAt = props.returnedAt;
    this.hourmeterAtDelivery = props.hourmeterAtDelivery;
    this.hourmeterAtReturn = props.hourmeterAtReturn;
    this.serviceLifeHours = props.serviceLifeHours;
    this.pcrTargetHours = props.pcrTargetHours;
    this.pcrOutcome = props.pcrOutcome;
    this.reason = props.reason;
    this.originSpraySessionIds = props.originSpraySessionIds;
  }

  get isPrematureFailure(): boolean {
    return this.pcrOutcome === 'PREMATURE_FAILURE';
  }
}

export type PcrComplianceGrouping = 'SUPPLIER' | 'MACHINE_MODEL' | 'COMPONENT_TYPE';

/** One row of GET /pcr-compliance (US42). */
export interface PcrComplianceEntry {
  groupKey: string;
  groupLabel: string;
  totalReturned: number;
  achievedPcr: number;
  prematureFailures: number;
  notEvaluable: number;
  complianceRate: number;
  averageServiceLifeHours: number;
}
