import {Component, effect, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatBadgeModule} from '@angular/material/badge';
import {MatTooltipModule} from '@angular/material/tooltip';
import {TranslatePipe} from '@ngx-translate/core';
import {NotificationsStore} from '../../../application/notifications.store';
import {IamStore} from '../../../../iam/application/iam.store';

/** Bell in the toolbar with the number of pending alerts; starts and stops the polling with the session. */
@Component({
  selector: 'app-alert-bell',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatBadgeModule, MatTooltipModule, TranslatePipe],
  templateUrl: './alert-bell.html',
  styleUrl: './alert-bell.css'
})
export class AlertBell {
  readonly iam = inject(IamStore);
  readonly store = inject(NotificationsStore);

  constructor() {
    effect(() => {
      if (this.iam.isSignedIn()) this.store.startPolling();
      else this.store.reload();
    });
  }
}
