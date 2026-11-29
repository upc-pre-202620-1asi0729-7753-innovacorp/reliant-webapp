import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {DatePipe} from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatTooltipModule} from '@angular/material/tooltip';
import {TranslatePipe} from '@ngx-translate/core';
import {NotificationsStore} from '../../../application/notifications.store';
import {AlertSeverity, AlertStatus} from '../../../domain/model/alert.entity';

@Component({
  selector: 'app-alert-list',
  imports: [RouterLink, DatePipe, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatSelectModule, MatProgressSpinner, MatTooltipModule, TranslatePipe],
  templateUrl: './alert-list.html',
  styleUrl: './alert-list.css'
})
export class AlertList {
  readonly store = inject(NotificationsStore);
  readonly statuses: (AlertStatus | 'ALL')[] = ['ALL', 'GENERATED', 'ESCALATED', 'ATTENDED'];
  readonly severities: (AlertSeverity | 'ALL')[] = ['ALL', 'CRITICAL', 'WARNING'];
  readonly columns = ['raisedAt', 'severity', 'kind', 'title', 'status', 'email', 'actions'];

  constructor() {
    this.store.reload();
  }

  attend(id: number) {
    this.store.attend(id);
  }
}
