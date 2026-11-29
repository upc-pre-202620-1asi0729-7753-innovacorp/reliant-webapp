import {Component, inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import {TranslatePipe} from '@ngx-translate/core';
import {RecoveredComponent} from '../../../domain/model/component.entity';
import {RegisterFieldReturnRequest} from '../../../infrastructure/field-returns-response';

/** Registers a field return (US40): hourmeter at return, date and reason. The platform computes the service life and the PCR outcome. */
@Component({
  selector: 'app-field-return-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, TranslatePipe],
  providers: [provideNativeDateAdapter()],
  templateUrl: './field-return-dialog.html',
  styleUrl: './field-return-dialog.css'
})
export class FieldReturnDialog {
  readonly component = inject<RecoveredComponent>(MAT_DIALOG_DATA);
  #fb = inject(FormBuilder);
  #ref = inject(MatDialogRef<FieldReturnDialog, RegisterFieldReturnRequest | undefined>);

  form = this.#fb.group({
    hourmeterAtReturn: new FormControl<number | null>(null, {validators: [Validators.required, Validators.min(0)]}),
    returnedAt: new FormControl<Date | null>(new Date()),
    reason: new FormControl<string>('', {nonNullable: true, validators: [Validators.required, Validators.minLength(5)]})
  });

  confirm() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const d = v.returnedAt;
    const returnedAt = d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null;
    this.#ref.close({hourmeterAtReturn: v.hourmeterAtReturn!, returnedAt, reason: v.reason.trim()});
  }

  cancel() {
    this.#ref.close(undefined);
  }
}
