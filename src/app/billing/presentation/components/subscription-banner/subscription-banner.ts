import {Component, effect, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CurrencyPipe, DatePipe} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {TranslatePipe} from '@ngx-translate/core';
import {BillingStore} from '../../../application/billing.store';
import {IamStore} from '../../../../iam/application/iam.store';

/**
 * Subscription banner shown to organization administrators on every page.
 * Reloads the billing state whenever the session changes (sign-in / sign-out).
 */
@Component({
  selector: 'app-subscription-banner',
  imports: [RouterLink, CurrencyPipe, DatePipe, MatButtonModule, MatIconModule, TranslatePipe],
  templateUrl: './subscription-banner.html',
  styleUrl: './subscription-banner.css'
})
export class SubscriptionBanner {
  readonly iam = inject(IamStore);
  readonly store = inject(BillingStore);

  constructor() {
    effect(() => {
      if (this.iam.isSignedIn() && this.iam.isAdmin()) this.store.load();
    });
  }
}
