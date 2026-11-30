import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { FooterContent } from '../footer-content/footer-content';
import { AuthenticationSection } from '../../../../iam/presentation/components/authentication-section/authentication-section';
import { IamStore } from '../../../../iam/application/iam.store';
import { SubscriptionBanner } from '../../../../billing/presentation/components/subscription-banner/subscription-banner';
import { AlertBell } from '../../../../notifications/presentation/components/alert-bell/alert-bell';

interface NavOption {
  link: string;
  label: string;
  icon: string;
  visible: boolean;
}

interface NavGroup {
  label: string;
  options: NavOption[];
}

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    LanguageSwitcher,
    FooterContent,
    AuthenticationSection,
    SubscriptionBanner,
    AlertBell,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  readonly iam = inject(IamStore);
  readonly menuOpen = signal(false);

  readonly groups = computed<NavGroup[]>(() => {
    const signedIn = this.iam.isSignedIn();
    const supplier = this.iam.isSupplier();
    const owner = this.iam.isAssetOwner();
    const admin = this.iam.isAdmin();

    const groups: NavGroup[] = [
      {
        label: 'nav.group.overview',
        options: [
          { link: '/home', label: 'option.home', icon: 'space_dashboard', visible: signedIn },
          { link: '/quick-start', label: 'option.quick-start', icon: 'rocket_launch', visible: supplier },
          {
            link: '/process-monitoring/spray-sessions',
            label: 'option.spray-sessions',
            icon: 'monitoring',
            visible: supplier,
          },
          {
            link: '/fault-diagnosis/fault-cases',
            label: 'option.fault-cases',
            icon: 'report',
            visible: supplier,
          },
          { link: '/notifications/alerts', label: 'option.alerts', icon: 'notifications', visible: signedIn },
        ],
      },
      {
        label: 'nav.group.traceability',
        options: [
          {
            link: '/traceability/recuperations',
            label: 'option.recuperations',
            icon: 'conveyor_belt',
            visible: supplier,
          },
          {
            link: '/traceability/components',
            label: 'option.components',
            icon: 'settings_input_component',
            visible: supplier || owner,
          },
          {
            link: '/traceability/customers',
            label: 'option.customers',
            icon: 'apartment',
            visible: supplier,
          },
          { link: '/traceability/pcr-compliance', label: 'option.pcr-compliance', icon: 'fact_check', visible: supplier || owner },
        ],
      },
      {
        label: 'nav.group.equipment',
        options: [
          {
            link: '/equipment/hvof-systems',
            label: 'option.hvof-systems',
            icon: 'precision_manufacturing',
            visible: supplier,
          },
        ],
      },
      {
        label: 'nav.group.reports',
        options: [
          { link: '/reporting/templates', label: 'option.report-templates', icon: 'dashboard_customize', visible: supplier },
          { link: '/reporting/generated', label: 'option.generated-reports', icon: 'picture_as_pdf', visible: supplier },
          { link: '/fault-diagnosis/fault-cases/frequency', label: 'option.fault-frequency', icon: 'bar_chart', visible: supplier },
        ],
      },
      {
        label: 'nav.group.account',
        options: [
          { link: '/billing/subscription', label: 'option.subscription', icon: 'card_membership', visible: admin },
          { link: '/billing/plans', label: 'option.plans', icon: 'workspace_premium', visible: admin },
          { link: '/iam/users', label: 'option.users', icon: 'group', visible: admin },
          { link: '/iam/preferences', label: 'option.preferences', icon: 'tune', visible: signedIn },
          { link: '/fault-diagnosis/fault-rules', label: 'option.fault-rules', icon: 'rule', visible: supplier && admin },
          { link: '/about', label: 'option.about', icon: 'info', visible: true },
        ],
      },
    ];

    return groups
      .map((g) => ({ ...g, options: g.options.filter((o) => o.visible) }))
      .filter((g) => g.options.length > 0);
  });

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}
