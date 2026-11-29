import {Component, inject, signal} from '@angular/core';
import {DecimalPipe, PercentPipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {TranslatePipe} from '@ngx-translate/core';
import {TraceabilityStore} from '../../../application/traceability.store';
import {PcrComplianceGrouping} from '../../../domain/model/field-return.entity';

/** PCR compliance report (US42): field returns grouped by supplier, machine model or component type in a date range. */
@Component({
  selector: 'app-pcr-compliance',
  imports: [DecimalPipe, PercentPipe, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatDatepickerModule, MatButtonToggleModule, MatProgressSpinner, TranslatePipe],
  providers: [provideNativeDateAdapter()],
  templateUrl: './pcr-compliance.html',
  styleUrl: './pcr-compliance.css'
})
export class PcrCompliance {
  readonly store = inject(TraceabilityStore);
  readonly groupings: PcrComplianceGrouping[] = ['SUPPLIER', 'MACHINE_MODEL', 'COMPONENT_TYPE'];
  readonly groupBy = signal<PcrComplianceGrouping>('SUPPLIER');
  readonly from = signal<Date | null>(null);
  readonly to = signal<Date | null>(null);
  readonly columns = ['group', 'totalReturned', 'achievedPcr', 'prematureFailures', 'notEvaluable', 'complianceRate', 'averageServiceLifeHours'];

  constructor() {
    const from = new Date();
    from.setFullYear(from.getFullYear() - 1);
    this.from.set(from);
    this.search();
  }

  search() {
    this.store.loadPcrCompliance(this.groupBy(), this.#iso(this.from()), this.#iso(this.to()));
  }

  changeGrouping(groupBy: PcrComplianceGrouping) {
    this.groupBy.set(groupBy);
    this.search();
  }

  rateClass(rate: number): string {
    return rate >= 0.9 ? 'completed' : rate >= 0.7 ? 'warning' : 'shutdown';
  }

  #iso(d: Date | null): string | null {
    return d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null;
  }
}
