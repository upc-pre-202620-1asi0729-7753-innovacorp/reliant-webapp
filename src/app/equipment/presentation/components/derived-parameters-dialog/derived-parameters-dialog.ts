import {Component, inject} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {TranslatePipe} from '@ngx-translate/core';
import {DerivedParameter, Recipe} from '../../../domain/model/recipe.entity';

type DerivedGroup = FormGroup<{
  name: FormControl<string>; leftParameter: FormControl<string>; operator: FormControl<DerivedParameter['operator']>;
  rightParameter: FormControl<string>; unitSymbol: FormControl<string>;
}>;

/** Defines the derived parameters of a DRAFT recipe from two of its measured parameters (US55). */
@Component({
  selector: 'app-derived-parameters-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatSelectModule, MatInputModule, TranslatePipe],
  templateUrl: './derived-parameters-dialog.html',
  styleUrl: './derived-parameters-dialog.css'
})
export class DerivedParametersDialog {
  readonly recipe = inject<Recipe>(MAT_DIALOG_DATA);
  #fb = inject(FormBuilder);
  #ref = inject(MatDialogRef<DerivedParametersDialog, DerivedParameter[] | undefined>);

  readonly operators: DerivedParameter['operator'][] = ['/', '*', '+', '-'];
  readonly measured = this.recipe.parameters.map(p => p.parameter);
  readonly rows = this.#fb.array<DerivedGroup>(this.recipe.derivedParameters.map(d => this.#row(d)));

  add() {
    this.rows.push(this.#row());
  }

  remove(index: number) {
    this.rows.removeAt(index);
  }

  save() {
    if (this.rows.invalid) return;
    this.#ref.close(this.rows.getRawValue());
  }

  cancel() {
    this.#ref.close(undefined);
  }

  #row(d?: DerivedParameter): DerivedGroup {
    return this.#fb.group({
      name: new FormControl<string>(d?.name ?? '', {nonNullable: true, validators: [Validators.required, Validators.pattern(/^[a-z][a-z0-9_]*$/)]}),
      leftParameter: new FormControl<string>(d?.leftParameter ?? this.measured[0] ?? '', {nonNullable: true, validators: [Validators.required]}),
      operator: new FormControl<DerivedParameter['operator']>(d?.operator ?? '/', {nonNullable: true, validators: [Validators.required]}),
      rightParameter: new FormControl<string>(d?.rightParameter ?? this.measured[1] ?? this.measured[0] ?? '', {nonNullable: true, validators: [Validators.required]}),
      unitSymbol: new FormControl<string>(d?.unitSymbol ?? '', {nonNullable: true})
    });
  }
}
