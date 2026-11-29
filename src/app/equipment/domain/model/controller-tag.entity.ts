import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type CanonicalDataType = 'BOOLEAN' | 'INTEGER' | 'REAL' | 'STRING';
export type TagMappingStatus = 'DISCOVERED' | 'MAPPED' | 'IGNORED';
export type TagRole = 'ANALOG_READING' | 'STATUS_FLAG' | 'RECIPE_NUMBER' | 'SPRAY_ACTIVE' | 'OTHER';

/** A tag of the controller catalog (US10) and its confirmed mapping to a subsystem and process parameter (US11). */
export class ControllerTag implements BaseEntity {
  id: number;
  hvofSystemId: number;
  controllerId: number;
  tagName: string;
  dataType: string;
  canonicalType: CanonicalDataType;
  description: string;
  status: TagMappingStatus;
  role: TagRole;
  subsystemId: number | null;
  parameter: string | null;
  unitSymbol: string | null;
  confirmedByUserId: number | null;

  constructor(props: {
    id: number; hvofSystemId: number; controllerId: number; tagName: string; dataType: string; canonicalType: CanonicalDataType; description: string;
    status: TagMappingStatus; role: TagRole; subsystemId: number | null; parameter: string | null; unitSymbol: string | null; confirmedByUserId: number | null;
  }) {
    this.id = props.id;
    this.hvofSystemId = props.hvofSystemId;
    this.controllerId = props.controllerId;
    this.tagName = props.tagName;
    this.dataType = props.dataType;
    this.canonicalType = props.canonicalType;
    this.description = props.description;
    this.status = props.status;
    this.role = props.role;
    this.subsystemId = props.subsystemId;
    this.parameter = props.parameter;
    this.unitSymbol = props.unitSymbol;
    this.confirmedByUserId = props.confirmedByUserId;
  }

  get isMapped(): boolean {
    return this.status === 'MAPPED';
  }
}

/** A row of the catalog exported from the controller, before the platform normalizes it. */
export interface ImportedTag {
  tagName: string;
  dataType: string;
  description: string;
}

/** What the user confirms for a tag. */
export interface TagMapping {
  role: TagRole;
  subsystemId: number | null;
  parameter: string | null;
  unitSymbol: string | null;
}
