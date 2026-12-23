import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { TranslationService } from './services/translation.service';

describe('App', () => {
  let documentLanguage: string;

  beforeEach(async () => {
    documentLanguage = document.documentElement.lang;
    vi.stubGlobal('localStorage', { getItem: () => 'es', setItem: vi.fn() });
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ images: ['1.jpg'] })));

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('es');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.lang = documentLanguage;
  });

  it('shows the mission, vision and all institutional values separately', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('#welcome-title')?.textContent).toContain('Canterbury');
    expect(compiled.querySelector('.mission p')?.textContent).toContain('pensamiento crítico');
    expect(compiled.querySelector('.mission p')?.textContent).not.toContain('Valores Institucionales');
    expect(compiled.querySelector('.vision p')?.textContent).toContain('transformación de la sociedad');
    expect(compiled.querySelectorAll('.value-grid dt')).toHaveLength(11);
    expect(compiled.querySelector('.value-grid dt')?.textContent).toContain('Amor');

    TestBed.inject(TranslationService).setLanguage('en');
    await fixture.whenStable();
    expect(compiled.querySelector('.values-panel .site-summary')?.textContent).toContain(
      'In coherence with our Christian identity',
    );
    expect(compiled.querySelectorAll('.value-grid dt')).toHaveLength(11);
    expect(document.documentElement.lang).toBe('en');
  });

  it('offers the gallery from the collapsible navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const toggle = compiled.querySelector<HTMLButtonElement>('.navbar-toggler')!;
    const galleryLink = compiled.querySelector<HTMLAnchorElement>('#navbarNav a[href="#galeria"]')!;

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelector(galleryLink.hash)).not.toBeNull();

    galleryLink.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});
