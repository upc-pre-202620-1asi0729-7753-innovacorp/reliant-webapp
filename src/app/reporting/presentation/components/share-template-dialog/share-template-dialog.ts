import {Component, computed, inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import {TranslatePipe} from '@ngx-translate/core';
import {ReportTemplate, TemplateVisibility} from '../../../domain/model/report-template.entity';
import {IamStore} from '../../../../iam/application/iam.store';

export interface TemplateSharing {
  visibility: TemplateVisibility;
  sharedWithUserIds: number[];
}

/** Visibility of a template: private to its owner, the whole organization or specific users (US61). */
@Component({
  selector: 'app-share-template-dialog',
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatRadioModule, TranslatePipe],
  templateUrl: './share-template-dialog.html',
  styleUrl: './share-template-dialog.css'
})
export class ShareTemplateDialog {
  readonly template = inject<ReportTemplate>(MAT_DIALOG_DATA);
  readonly iam = inject(IamStore);
  #fb = inject(FormBuilder);
  #ref = inject(MatDialogRef<ShareTemplateDialog, TemplateSharing | undefined>);

  readonly visibilities: TemplateVisibility[] = ['PRIVATE', 'ORGANIZATION', 'SHARED'];
  /** Other users of the organization; the list is only available to administrators, otherwise ids are typed. */
  readonly colleagues = computed(() => this.iam.users().filter(u => u.id !== this.iam.userId()));

  form = this.#fb.group({
    visibility: new FormControl<TemplateVisibility>(this.template.visibility, {nonNullable: true, validators: [Validators.required]}),
    sharedWithUserIds: new FormControl<number[]>(this.template.sharedWithUserIds, {nonNullable: true}),
    typedIds: new FormControl<string>(this.template.sharedWithUserIds.join(', '), {nonNullable: true})
  });

  constructor() {
    if (this.iam.isAdmin() && this.iam.users().length === 0) this.iam.loadUsersAndRoles();
  }

  confirm() {
    const v = this.form.getRawValue();
    const ids = v.visibility !== 'SHARED' ? []
      : this.colleagues().length > 0 ? v.sharedWithUserIds
        : v.typedIds.split(/[\s,;]+/).map(Number).filter(n => Number.isInteger(n) && n > 0);
    this.#ref.close({visibility: v.visibility, sharedWithUserIds: [...new Set(ids)]});
  }

  cancel() {
    this.#ref.close(undefined);
  }
}
