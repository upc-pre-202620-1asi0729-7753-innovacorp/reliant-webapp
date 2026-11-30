import {Component, computed, effect, inject} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {DatePipe, DecimalPipe} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatChipsModule} from '@angular/material/chips';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatTooltipModule} from '@angular/material/tooltip';
import {TranslatePipe} from '@ngx-translate/core';
import {TraceabilityStore} from '../../../application/traceability.store';
import {IamStore} from '../../../../iam/application/iam.store';
import {FieldReturnDialog} from '../../components/field-return-dialog/field-return-dialog';
import {RegisterFieldReturnRequest} from '../../../infrastructure/field-returns-response';
import {ReportingStore} from '../../../../reporting/application/reporting.store';

/** Everything Traceability knows about a component (US17): recuperations with their sessions and the field returns (US40, US43). */
@Component({
  selector: 'app-component-detail',
  imports: [RouterLink, DatePipe, DecimalPipe, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatProgressSpinner, MatTooltipModule, TranslatePipe],
  templateUrl: './component-detail.html',
  styleUrl: './component-detail.css'
})
export class ComponentDetail {
  readonly store = inject(TraceabilityStore);
  readonly iam = inject(IamStore);
  readonly reporting = inject(ReportingStore);
  #route = inject(ActivatedRoute);
  #router = inject(Router);
  #dialog = inject(MatDialog);

  readonly componentId = toSignal(this.#route.params.pipe(map(p => +p['id'])), {initialValue: 0});
  readonly history = computed(() => this.store.history());
  readonly component = computed(() => this.history()?.component ?? this.store.getComponentById(this.componentId())());
  readonly recuperations = computed(() => this.history()?.recuperations ?? []);
  readonly fieldReturns = computed(() => this.history()?.fieldReturns ?? []);
  readonly deliveredRecuperations = computed(() => this.recuperations().filter(r => r.status === 'COMPLETED' || r.status === 'DELIVERED'));

  readonly recuperationColumns = ['workOrderNumber', 'receivedAt', 'completedAt', 'hourmeterAtEntry', 'status', 'sessions'];
  readonly fieldReturnColumns = ['returnedAt', 'hourmeter', 'serviceLife', 'pcrTarget', 'outcome', 'reason', 'origin'];
  readonly reportColumns = ['generatedAt', 'kind', 'fileName', 'subject'];

  constructor() {
    effect(() => {
      const id = this.componentId();
      if (id) {
        this.store.loadHistory(id);
        this.reporting.loadComponentReports(id);
      }
    });
  }

  registerReturn() {
    const c = this.component();
    if (!c) return;
    this.#dialog.open(FieldReturnDialog, {data: c, width: '520px'}).afterClosed().subscribe((r: RegisterFieldReturnRequest | undefined) => {
      if (r) this.store.registerFieldReturn(c.id, r);
    });
  }

  back() {
    this.#router.navigate(['traceability/components']).then();
  }
}
