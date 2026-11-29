import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type SpraySessionStatus = 'unassigned' | 'active' | 'completed' | 'aborted' | 'interrupted';
export type RecipeVerification = 'PENDING' | 'VERIFIED' | 'MISMATCH';

/**
 * A spray session. Opened by the operator (ACTIVE) or by telemetry that found no active session on the system
 * (UNASSIGNED, US57) until a supervisor assigns it to a recuperation and recipe.
 */
export class SpraySession implements BaseEntity {
  #id: number;
  #hvofSystemId: number;
  #recuperationId: number | null;
  #operatorId: number;
  #recipeNumber: number;
  #startedAt: string;
  #endedAt: string | null;
  #timeZone: string;
  #status: SpraySessionStatus;
  #abortReason: string | null;
  #recipeVerification: RecipeVerification;
  #recipeApplicabilityWarning: boolean;
  #currentPassStartedAt: string | null;

  constructor(props: {
    id: number; hvofSystemId: number; recuperationId: number | null; operatorId: number; recipeNumber: number;
    startedAt: string; endedAt: string | null; timeZone: string; status: SpraySessionStatus; abortReason?: string | null;
    recipeVerification?: RecipeVerification; recipeApplicabilityWarning?: boolean; currentPassStartedAt?: string | null;
  }) {
    this.#id = props.id;
    this.#hvofSystemId = props.hvofSystemId;
    this.#recuperationId = props.recuperationId;
    this.#operatorId = props.operatorId;
    this.#recipeNumber = props.recipeNumber;
    this.#startedAt = props.startedAt;
    this.#endedAt = props.endedAt;
    this.#timeZone = props.timeZone;
    this.#status = props.status;
    this.#abortReason = props.abortReason ?? null;
    this.#recipeVerification = props.recipeVerification ?? 'PENDING';
    this.#recipeApplicabilityWarning = props.recipeApplicabilityWarning ?? false;
    this.#currentPassStartedAt = props.currentPassStartedAt ?? null;
  }

  get id(): number { return this.#id; }
  set id(value: number) { this.#id = value; }
  get hvofSystemId(): number { return this.#hvofSystemId; }
  set hvofSystemId(value: number) { this.#hvofSystemId = value; }
  get recuperationId(): number | null { return this.#recuperationId; }
  set recuperationId(value: number | null) { this.#recuperationId = value; }
  get operatorId(): number { return this.#operatorId; }
  set operatorId(value: number) { this.#operatorId = value; }
  get recipeNumber(): number { return this.#recipeNumber; }
  set recipeNumber(value: number) { this.#recipeNumber = value; }
  get startedAt(): string { return this.#startedAt; }
  set startedAt(value: string) { this.#startedAt = value; }
  get endedAt(): string | null { return this.#endedAt; }
  set endedAt(value: string | null) { this.#endedAt = value; }
  get timeZone(): string { return this.#timeZone; }
  set timeZone(value: string) { this.#timeZone = value; }
  get status(): SpraySessionStatus { return this.#status; }
  set status(value: SpraySessionStatus) { this.#status = value; }
  get abortReason(): string | null { return this.#abortReason; }
  set abortReason(value: string | null) { this.#abortReason = value; }
  get recipeVerification(): RecipeVerification { return this.#recipeVerification; }
  get recipeApplicabilityWarning(): boolean { return this.#recipeApplicabilityWarning; }
  get currentPassStartedAt(): string | null { return this.#currentPassStartedAt; }

  get isActive(): boolean { return this.#status === 'active'; }
  get isUnassigned(): boolean { return this.#status === 'unassigned'; }
  /** Active and unassigned sessions keep receiving telemetry. */
  get acceptsReadings(): boolean { return this.isActive || this.isUnassigned; }
  get isSpraying(): boolean { return this.#currentPassStartedAt !== null; }
}
