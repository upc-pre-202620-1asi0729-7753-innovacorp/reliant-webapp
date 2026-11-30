import {Component, computed, inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {TranslatePipe} from '@ngx-translate/core';
import {SpraySession} from '../../../domain/model/spray-session.entity';
import {TraceabilityStore} from '../../../../traceability/application/traceability.store';
import {EquipmentStore} from '../../../../equipment/application/equipment.store';

export interface SessionAssignment {
  recuperationId: number;
  recipeNumber: number;
}

/** Assigns an UNASSIGNED session (opened by telemetry) to a recuperation order and an active recipe of its system (US57). */
@Component({
  selector: 'app-assign-session-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatSelectModule, TranslatePipe],
  templateUrl: './assign-session-dialog.html',
  styleUrl: './assign-session-dialog.css'
})
export class AssignSessionDialog {
  readonly session = inject<SpraySession>(MAT_DIALOG_DATA);
  readonly traceability = inject(TraceabilityStore);
  readonly equipment = inject(EquipmentStore);
  #fb = inject(FormBuilder);
  #ref = inject(MatDialogRef<AssignSessionDialog, SessionAssignment | undefined>);

  readonly recipes = computed(() => this.equipment.activeRecipesOf(this.session.hvofSystemId)());
  readonly orders = computed(() => this.traceability.openRecuperations());

  form = this.#fb.group({
    recuperationId: new FormControl<number | null>(null, {validators: [Validators.required]}),
    recipeNumber: new FormControl<number | null>(null, {validators: [Validators.required]})
  });

  confirm() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.#ref.close({recuperationId: v.recuperationId!, recipeNumber: v.recipeNumber!});
  }

  cancel() {
    this.#ref.close(undefined);
  }
}
