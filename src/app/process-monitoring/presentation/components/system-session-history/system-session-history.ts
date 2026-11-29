import {Component, inject, input, OnInit, signal} from '@angular/core';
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
import {TranslatePipe} from '@ngx-translate/core';
import {ProcessMonitoringStore} from '../../../application/process-monitoring.store';
import {TraceabilityStore} from '../../../../traceability/application/traceability.store';

/** Session history of one HVOF system with a date range, read from GET /hvof-systems/{id}/spray-sessions (US24). */
@Component({
  selector: 'app-system-session-history',
  imports: [DatePipe, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, TranslatePipe],
  providers: [provideNativeDateAdapter()],
  templateUrl: './system-session-history.html',
  styleUrl: './system-session-history.css'
})
export class SystemSessionHistory implements OnInit {
  readonly hvofSystemId = input.required<number>();
  readonly store = inject(ProcessMonitoringStore);
  readonly traceability = inject(TraceabilityStore);
  #router = inject(Router);

  readonly from = signal<Date | null>(null);
  readonly to = signal<Date | null>(null);
  readonly columns = ['id', 'startedAt', 'endedAt', 'recuperation', 'recipeNumber', 'verification', 'status', 'actions'];

  ngOnInit() {
    const from = new Date();
    from.setDate(from.getDate() - 30);
    from.setHours(0, 0, 0, 0);
    this.from.set(from);
    this.search();
  }

  search() {
    const to = this.to();
    const end = to ? new Date(to) : null;
    end?.setHours(23, 59, 59, 999);
    this.store.loadSystemSessions(this.hvofSystemId(), this.from(), end);
  }

  workOrder(id: number | null): string {
    if (id === null) return '—';
    return this.traceability.getRecuperationById(id)()?.workOrderNumber ?? `#${id}`;
  }

  open(id: number) {
    this.#router.navigate(['process-monitoring/spray-sessions', id]).then();
  }
}
