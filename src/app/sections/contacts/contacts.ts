import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { CONTACTS_DATA, ContactChannel } from '../../data/contacts.data';

@Component({
  selector: 'app-contacts',
  imports: [],
  templateUrl: './contacts.html',
  styleUrl: './contacts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contacts {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly contacts = CONTACTS_DATA;
  protected readonly copiedId = signal<string | null>(null);

  private copyTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimeoutId !== null) {
        clearTimeout(this.copyTimeoutId);
      }
    });
  }

  protected async copyContact(contact: ContactChannel): Promise<void> {
    if (!contact.copyValue || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(contact.copyValue);
      this.copiedId.set(contact.id);

      if (this.copyTimeoutId !== null) {
        clearTimeout(this.copyTimeoutId);
      }
      this.copyTimeoutId = setTimeout(() => {
        this.copiedId.set(null);
      }, 2000);
    } catch {
      // Si el navegador bloquea el portapapeles, falla silenciosamente sin romper la UI
    }
  }
}