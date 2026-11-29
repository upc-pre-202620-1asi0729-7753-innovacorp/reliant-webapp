import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {ControllerTag} from '../domain/model/controller-tag.entity';
import {ControllerTagResource, ControllerTagsResponse} from './controller-tags-response';

export class ControllerTagAssembler implements BaseAssembler<ControllerTag, ControllerTagResource, ControllerTagsResponse> {
  toEntitiesFromResponse(response: ControllerTagsResponse): ControllerTag[] {
    return response.tags.map(r => this.toEntityFromResource(r));
  }

  toEntityFromResource(r: ControllerTagResource): ControllerTag {
    return new ControllerTag({
      id: r.id, hvofSystemId: r.hvofSystemId, controllerId: r.controllerId, tagName: r.tagName, dataType: r.dataType, canonicalType: r.canonicalType,
      description: r.description ?? '', status: r.status, role: r.role, subsystemId: r.subsystemId ?? null, parameter: r.parameter ?? null,
      unitSymbol: r.unitSymbol ?? null, confirmedByUserId: r.confirmedByUserId ?? null
    });
  }

  toResourceFromEntity(e: ControllerTag): ControllerTagResource {
    return {...e} as ControllerTagResource;
  }
}
