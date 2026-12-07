import { Component, HostListener, inject, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

export interface NavOption {
  label: string;
  route: string;
  iconUrl: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnDestroy {
  private readonly router = inject(Router);
  readonly isMenuOpen = signal(false);
  readonly isLoading = signal(true);
  readonly isLoaded = signal(false);

  readonly navOptions: NavOption[] = [
    { label: 'Home', route: '/', iconUrl: 'icons/house.svg' },
    { label: 'Projects', route: '/projects', iconUrl: 'icons/lightbulb-fill.svg' },
    { label: 'About', route: '/about', iconUrl: 'icons/person-fill.svg' },
    { label: 'Contact', route: '/contact', iconUrl: 'icons/telephone.svg' }
  ];

  readonly currentIconUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith(null),
      map(() => {
        const currentUrl = this.router.url.split('?')[0].split('#')[0];
        const currentOption = this.navOptions.find((option) =>
          option.route === '/'
            ? currentUrl === '/'
            : currentUrl === option.route || currentUrl.startsWith(`${option.route}/`)
        );

        return currentOption?.iconUrl ?? 'icons/house.svg';
      })
    ),
    { initialValue: 'icons/house.svg' }
  );

  private readonly exitTimer = window.setTimeout(() => this.isLoaded.set(true), 900);
  private readonly loadingTimer = window.setTimeout(() => this.isLoading.set(false), 1550);

  toggleMenu(event: Event): void {
    event.stopPropagation();
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (target && !target.closest('.cutout-top-left')) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.exitTimer);
    window.clearTimeout(this.loadingTimer);
  }
}