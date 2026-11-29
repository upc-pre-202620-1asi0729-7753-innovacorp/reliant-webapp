import {computed, inject, Injectable, signal} from '@angular/core';
import {catchError, EMPTY, exhaustMap, Observable, retry, Subscription, timer} from 'rxjs';
import {Alert, AlertSeverity, AlertStatus} from '../domain/model/alert.entity';
import {NotificationsApi} from '../infrastructure/notifications-api';
import {IamStore} from '../../iam/application/iam.store';

/**
 * In-app alerts of the signed-in organization (US31–US34). The list is refreshed every minute while the
 * user is signed in, so the bell in the toolbar reflects alerts raised by telemetry without reloading the page.
 */
@Injectable({providedIn: 'root'})
export class NotificationsStore {
  readonly #api = inject(NotificationsApi);
  readonly #iam = inject(IamStore);

  readonly #alertsSignal = signal<Alert[]>([]);
  readonly alerts = this.#alertsSignal.asReadonly();
  readonly pendingAlerts = computed(() => this.alerts().filter(a => a.isPending));
  readonly pendingCount = computed(() => this.pendingAlerts().length);
  readonly criticalPendingCount = computed(() => this.pendingAlerts().filter(a => a.isCritical).length);
  readonly escalatedCount = computed(() => this.alerts().filter(a => a.status === 'ESCALATED').length);

  readonly statusFilter = signal<AlertStatus | 'ALL'>('ALL');
  readonly severityFilter = signal<AlertSeverity | 'ALL'>('ALL');
  readonly filteredAlerts = computed(() => this.alerts().filter(a =>
    (this.statusFilter() === 'ALL' || a.status === this.statusFilter()) &&
    (this.severityFilter() === 'ALL' || a.severity === this.severityFilter())));

  readonly #loadingSignal = signal(false);
  readonly loading = this.#loadingSignal.asReadonly();
  readonly #errorSignal = signal<string | null>(null);
  readonly error = this.#errorSignal.asReadonly();
  readonly #lastUpdateSignal = signal<Date | null>(null);
  readonly lastUpdate = this.#lastUpdateSignal.asReadonly();
  #polling: Subscription | null = null;

  reload(): void {
    if (!this.#iam.isSignedIn()) {
      this.stopPolling();
      this.#alertsSignal.set([]);
      return;
    }
    this.#loadingSignal.set(true);
    this.#api.getAlerts().subscribe({
      next: alerts => {
        this.#alertsSignal.set(alerts);
        this.#lastUpdateSignal.set(new Date());
        this.#loadingSignal.set(false);
      },
      error: err => {
        this.#errorSignal.set(this.#formatError(err, 'Failed to load alerts'));
        this.#loadingSignal.set(false);
      }
    });
  }

  startPolling(everyMs = 60000): void {
    if (this.#polling) return;
    this.#polling = timer(0, everyMs).pipe(
      exhaustMap(() => this.#api.getAlerts().pipe(catchError(() => EMPTY)))
    ).subscribe(alerts => {
      this.#alertsSignal.set(alerts);
      this.#lastUpdateSignal.set(new Date());
    });
  }

  stopPolling(): void {
    this.#polling?.unsubscribe();
    this.#polling = null;
  }

  attend(id: number): void {
    this.#run(this.#api.attendAlert(id), attended =>
      this.#alertsSignal.update(list => list.map(a => a.id === attended.id ? attended : a)), 'Failed to attend alert');
  }

  #run<T>(request: Observable<T>, onNext: (value: T) => void, fallback: string): void {
    this.#loadingSignal.set(true);
    this.#errorSignal.set(null);
    request.pipe(retry({count: 1, delay: 300})).subscribe({
      next: value => {
        onNext(value);
        this.#loadingSignal.set(false);
      },
      error: err => {
        this.#errorSignal.set(this.#formatError(err, fallback));
        this.#loadingSignal.set(false);
      }
    });
  }

  #formatError(error: unknown, fallback: string): string {
    return error instanceof Error ? error.message : fallback;
  }
}
