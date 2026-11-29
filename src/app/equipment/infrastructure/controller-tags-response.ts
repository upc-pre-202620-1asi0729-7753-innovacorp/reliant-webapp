import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';
import {CanonicalDataType, TagMappingStatus, TagRole} from '../domain/model/controller-tag.entity';

export interface ControllerTagsResponse extends BaseResponse { tags: ControllerTagResource[]; }

export interface ControllerTagResource extends BaseResource {
  id: number;
  hvofSystemId: number;
  controllerId: number;
  tagName: string;
  dataType: string;
  canonicalType: CanonicalDataType;
  description: string | null;
  status: TagMappingStatus;
  role: TagRole;
  subsystemId: number | null;
  parameter: string | null;
  unitSymbol: string | null;
  confirmedByUserId: number | null;
}
