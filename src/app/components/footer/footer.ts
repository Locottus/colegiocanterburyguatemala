import { Component, signal } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

interface QuickLink {
  nameKey: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  currentYear = signal(new Date().getFullYear());
  institutionalEmail = signal('info@colegiocanterburyguatemala.com');
  
  constructor(public translationService: TranslationService) {}
  
  socialLinks = signal<SocialLink[]>([
    {
      name: 'TikTok',
      icon: 'fab fa-tiktok',
      url: 'https://www.tiktok.com/@colegio.episcopal6'
    },
    {
      name: 'Facebook',
      icon: 'fab fa-facebook-f',
      url: 'https://www.facebook.com/profile.php?id=61578485698807'
    }
  ]);
  
  quickLinks = signal<QuickLink[]>([
    { nameKey: 'nav.home', url: '#inicio' },
    { nameKey: 'nav.about', url: '#nosotros' },
    { nameKey: 'nav.levels', url: '#niveles' },
    { nameKey: 'news.title', url: '#noticias' },
    { nameKey: 'nav.contact', url: '#contacto' }
  ]);
}
