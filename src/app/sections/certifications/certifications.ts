import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CERTIFICATIONS_DATA, CertificationItem } from '../../data/certifications.data';
import { DetailModal } from '../../shared/detail-modal/detail-modal';
import { ExpandableDrawer } from '../../shared/expandable-drawer/expandable-drawer';

@Component({
  selector: 'app-certifications',
  imports: [DetailModal, ExpandableDrawer],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Certifications {
  protected readonly certifications = CERTIFICATIONS_DATA;
  protected readonly selectedCert = signal<CertificationItem | null>(null);

  protected openCertification(cert: CertificationItem): void {
    this.selectedCert.set(cert);
  }

  protected closeCertification(): void {
    this.selectedCert.set(null);
  }
}