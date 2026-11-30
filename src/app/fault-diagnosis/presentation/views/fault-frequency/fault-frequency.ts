import {Component, computed, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {DatePipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {TranslatePipe} from '@ngx-translate/core';
import {FaultDiagnosisStore} from '../../../application/fault-diagnosis.store';
import {EquipmentStore} from '../../../../equipment/application/equipment.store';
import {ChartWidget} from '../../../../shared/presentation/components/chart-widget/chart-widget';

/** Fault frequency report (US38) and the recurring patterns detected by the platform (US29). */
@Component({
  selector: 'app-fault-frequency',
  imports: [DatePipe, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatProgressSpinner, TranslatePipe, ChartWidget],
  providers: [provideNativeDateAdapter()],
  templateUrl: './fault-frequency.html',
  styleUrl: './fault-frequency.css'
})
export class FaultFrequency {
  readonly store = inject(FaultDiagnosisStore);
  readonly equipment = inject(EquipmentStore);
  #router = inject(Router);

  readonly from = signal<Date | null>(null);
  readonly to = signal<Date | null>(null);
  readonly days = signal(30);
  readonly threshold = signal(3);
  readonly columns = ['system', 'parameter', 'band', 'cases', 'openCases', 'lastEpochMillis', 'recurring', 'actions'];

  readonly chartLabels = computed(() => this.store.frequency().map(e => `${this.systemCode(e.hvofSystemId)} · ${e.parameter} · ${e.band}`));
  readonly chartValues = computed(() => this.store.frequency().map(e => e.cases));
  readonly totalCases = computed(() => this.store.frequency().reduce((n, e) => n + e.cases, 0));

  constructor() {
    const from = new Date();
    from.setDate(from.getDate() - 30);
    from.setHours(0, 0, 0, 0);
    this.from.set(from);
    this.search();
    this.store.loadRecurringPatterns(this.days(), this.threshold());
  }

  search() {
    const to = this.to();
    const end = to ? new Date(to) : null;
    end?.setHours(23, 59, 59, 999);
    this.store.loadFrequency(this.from()?.getTime() ?? null, end?.getTime() ?? null);
  }

  searchPatterns() {
    this.store.loadRecurringPatterns(this.days(), this.threshold());
  }

  systemCode(id: number): string {
    return this.equipment.getHvofSystemById(id)()?.code ?? `#${id}`;
  }

  openCase(id: number) {
    this.#router.navigate(['fault-diagnosis/fault-cases', id]).then();
  }
}
