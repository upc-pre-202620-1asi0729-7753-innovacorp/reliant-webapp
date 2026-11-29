import {Component, effect, inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {TranslatePipe} from '@ngx-translate/core';
import {UserPreferencesStore} from '../../../application/user-preferences.store';
import {IamStore} from '../../../application/iam.store';
import {AlertSeverityThreshold, FlowUnit, PressureUnit, TemperatureUnit, UserPreferences} from '../../../domain/model/user-preferences.entity';

@Component({
  selector: 'app-user-preferences-form',
  imports: [ReactiveFormsModule, MatCardModule, MatButtonModule, MatFormFieldModule, MatSelectModule, MatSlideToggleModule, MatProgressSpinner, TranslatePipe],
  templateUrl: './user-preferences-form.html',
  styleUrl: './user-preferences-form.css'
})
export class UserPreferencesForm {
  readonly store = inject(UserPreferencesStore);
  readonly iam = inject(IamStore);
  #fb = inject(FormBuilder);

  readonly temperatureUnits: TemperatureUnit[] = ['CELSIUS', 'FAHRENHEIT'];
  readonly pressureUnits: PressureUnit[] = ['BAR', 'PSI'];
  readonly flowUnits: FlowUnit[] = ['LPM', 'SCFH'];
  readonly severities: AlertSeverityThreshold[] = ['WARNING', 'CRITICAL'];

  form = this.#fb.group({
    temperatureUnit: new FormControl<TemperatureUnit>('CELSIUS', {nonNullable: true, validators: [Validators.required]}),
    pressureUnit: new FormControl<PressureUnit>('BAR', {nonNullable: true, validators: [Validators.required]}),
    flowUnit: new FormControl<FlowUnit>('LPM', {nonNullable: true, validators: [Validators.required]}),
    alertsInApp: new FormControl<boolean>(true, {nonNullable: true}),
    alertsByEmail: new FormControl<boolean>(false, {nonNullable: true}),
    minimumAlertSeverity: new FormControl<AlertSeverityThreshold>('WARNING', {nonNullable: true, validators: [Validators.required]})
  });

  constructor() {
    this.store.load();
    effect(() => {
      const p = this.store.preferences();
      if (p) this.form.patchValue({
        temperatureUnit: p.temperatureUnit, pressureUnit: p.pressureUnit, flowUnit: p.flowUnit,
        alertsInApp: p.alertsInApp, alertsByEmail: p.alertsByEmail, minimumAlertSeverity: p.minimumAlertSeverity
      }, {emitEvent: false});
    });
  }

  save() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.store.save(new UserPreferences({userId: this.iam.userId() ?? 0, ...v, persisted: true}));
  }
}
