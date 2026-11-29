import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {FieldReturn} from '../domain/model/field-return.entity';
import {FieldReturnResource, FieldReturnsResponse} from './field-returns-response';

export class FieldReturnAssembler implements BaseAssembler<FieldReturn, FieldReturnResource, FieldReturnsResponse> {
  toEntitiesFromResponse(response: FieldReturnsResponse): FieldReturn[] {
    return response.fieldReturns.map(r => this.toEntityFromResource(r));
  }

  toEntityFromResource(r: FieldReturnResource): FieldReturn {
    return new FieldReturn({
      id: r.id, componentId: r.componentId, customerId: r.customerId, recuperationId: r.recuperationId ?? null, supplierOrganizationId: r.supplierOrganizationId,
      assetOwnerOrganizationId: r.assetOwnerOrganizationId ?? null, returnedAt: r.returnedAt, hourmeterAtDelivery: r.hourmeterAtDelivery ?? null,
      hourmeterAtReturn: r.hourmeterAtReturn, serviceLifeHours: r.serviceLifeHours ?? null, pcrTargetHours: r.pcrTargetHours ?? null,
      pcrOutcome: r.pcrOutcome, reason: r.reason, originSpraySessionIds: r.originSpraySessionIds ?? []
    });
  }

  toResourceFromEntity(e: FieldReturn): FieldReturnResource {
    return {...e} as FieldReturnResource;
  }
}
