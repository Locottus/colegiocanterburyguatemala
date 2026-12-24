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

  it('shows the public MINEDUC and program codes on the corresponding level cards', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = Array.from(compiled.querySelectorAll('#niveles .level-card'));
    const levelCodes = () =>
      cards.map((card) =>
        card.querySelector('.level-codes')?.textContent?.trim().replace(/\s+/g, ' '),
      );

    expect(levelCodes()).toEqual([
      'Código MINEDUC: 01-15-0396-42',
      'Código MINEDUC: 01-15-0397-43',
      'Código MINEDUC: 01-15-0398-45',
      'Código MINEDUC: 01-15-0603-46 Código de carrera: 253',
    ]);
    expect(compiled.querySelector('footer a[href="#niveles"]')?.textContent).toContain(
      'Autorizado por el MINEDUC',
    );

    TestBed.inject(TranslationService).setLanguage('en');
    await fixture.whenStable();
    expect(levelCodes()[3]).toBe('MINEDUC code: 01-15-0603-46 Program code: 253');
  });

  it('omits language modality claims from the portal', async () => {
    const fixture = TestBed.createComponent(App);
    const translationService = TestBed.inject(TranslationService);
    const compiled = fixture.nativeElement as HTMLElement;
    const locales = [
      ['es', 'monolingüe'],
      ['en', 'monolingual'],
      ['fr', 'monolingues'],
      ['pt', 'monolíngue'],
      ['de', 'einsprachig'],
    ] as const;

    for (const [language, modality] of locales) {
      translationService.setLanguage(language);
      await fixture.whenStable();

      expect(compiled.querySelector('#niveles .section-intro')?.textContent).not.toContain(modality);
      for (const selector of ['.hero-principles', '.feature-list']) {
        expect(compiled.querySelector(selector)?.textContent).not.toMatch(/bil[ií]ng|zweisprach/i);
      }
    }
  });

  it('shows the school social links in the footer and opens them in new tabs', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('footer .social-links a'));

    expect(links.map((link) => [link.textContent?.trim(), link.href, link.target])).toEqual([
      ['TikTok', 'https://www.tiktok.com/@colegio.episcopal6', '_blank'],
      ['Facebook', 'https://www.facebook.com/profile.php?id=61578485698807', '_blank'],
    ]);
  });

  it('shows a localized development credit linking to HH Consulting Services', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector('footer a[href="https://hh-consultingservices.com/"]');

    expect(link?.textContent?.trim()).toBe('HH Consulting Services');
    expect(link?.parentElement?.textContent).toContain('Sitio desarrollado por');

    TestBed.inject(TranslationService).setLanguage('en');
    await fixture.whenStable();
    expect(link?.parentElement?.textContent).toContain('Website developed by');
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
