import {inject, Injectable, signal} from '@angular/core';
import {UserPreferences} from '../domain/model/user-preferences.entity';
import {IamApi} from '../infrastructure/iam-api';
import {IamStore} from './iam.store';

/** Preferences of the signed-in user. Loaded on demand (preferences view, unit conversions). */
@Injectable({providedIn: 'root'})
export class UserPreferencesStore {
  readonly #api = inject(IamApi);
  readonly #iam = inject(IamStore);

  readonly #preferencesSignal = signal<UserPreferences | null>(null);
  readonly preferences = this.#preferencesSignal.asReadonly();
  readonly #loadingSignal = signal(false);
  readonly loading = this.#loadingSignal.asReadonly();
  readonly #errorSignal = signal<string | null>(null);
  readonly error = this.#errorSignal.asReadonly();
  readonly #savedSignal = signal(false);
  readonly saved = this.#savedSignal.asReadonly();

  load(): void {
    if (!this.#iam.isSignedIn()) {
      this.#preferencesSignal.set(null);
      return;
    }
    this.#loadingSignal.set(true);
    this.#errorSignal.set(null);
    this.#api.getPreferences().subscribe({
      next: preferences => {
        this.#preferencesSignal.set(preferences);
        this.#loadingSignal.set(false);
      },
      error: err => {
        this.#preferencesSignal.set(UserPreferences.defaults(this.#iam.userId() ?? 0));
        this.#errorSignal.set(err instanceof Error ? err.message : 'Failed to load preferences');
        this.#loadingSignal.set(false);
      }
    });
  }

  save(preferences: UserPreferences): void {
    this.#loadingSignal.set(true);
    this.#errorSignal.set(null);
    this.#savedSignal.set(false);
    this.#api.updatePreferences(preferences).subscribe({
      next: saved => {
        this.#preferencesSignal.set(saved);
        this.#savedSignal.set(true);
        this.#loadingSignal.set(false);
      },
      error: err => {
        this.#errorSignal.set(err instanceof Error ? err.message : 'Failed to save preferences');
        this.#loadingSignal.set(false);
      }
    });
  }
}
