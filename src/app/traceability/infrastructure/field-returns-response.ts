import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';
import {PcrOutcome} from '../domain/model/field-return.entity';
import {ComponentResource} from './components-response';
import {RecuperationResource} from './recuperations-response';

export interface FieldReturnsResponse extends BaseResponse { fieldReturns: FieldReturnResource[]; }

export interface FieldReturnResource extends BaseResource {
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
  originSpraySessionIds: number[] | null;
}

export interface RegisterFieldReturnRequest {
  hourmeterAtReturn: number;
  returnedAt: string | null;
  reason: string;
}

/** GET /components/{id}/history */
export interface ComponentHistoryResource {
  component: ComponentResource;
  recuperations: RecuperationResource[];
  fieldReturns: FieldReturnResource[];
}
