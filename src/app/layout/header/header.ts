import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DEFAULT_NAV_ITEMS, NavItem } from '../navigation.config';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  readonly brandLabel = input('<MagusDeveloper />');
  readonly brandIcon = input('terminal');
  readonly brandHref = input('#inicio');
  readonly navItems = input<readonly NavItem[]>(DEFAULT_NAV_ITEMS);
  readonly activeHref = input<string | null>(null);
}