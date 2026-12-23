import { Component, signal } from '@angular/core';
import { TranslationService, Language } from '../../services/translation.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  isMenuOpen = signal(false);
  isLanguageMenuOpen = signal(false);

  constructor(public translationService: TranslationService) {}

  toggleMenu(): void {
    if (this.isMenuOpen()) {
      this.closeMenus();
    } else {
      this.isMenuOpen.set(true);
    }
  }

  closeMenus(): void {
    this.isMenuOpen.set(false);
    this.isLanguageMenuOpen.set(false);
  }

  toggleLanguageMenu(): void {
    this.isLanguageMenuOpen.update(value => !value);
  }

  changeLanguage(lang: Language): void {
    this.translationService.setLanguage(lang);
    this.isLanguageMenuOpen.set(false);
  }

  getCurrentLanguage() {
    return this.translationService.availableLanguages.find(
      l => l.code === this.translationService.currentLang()
    );
  }
}
