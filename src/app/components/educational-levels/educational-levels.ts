import { Component, signal } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

interface EducationalLevelItem {
  titleKey: string;
  agesKey: string;
  mineducCode: string;
  programCode?: string;
  icon: string;
  color: string;
  featuresKeys: string[];
}

@Component({
  selector: 'app-educational-levels',
  imports: [],
  templateUrl: './educational-levels.html',
  styleUrl: './educational-levels.css'
})
export class EducationalLevels {
  constructor(public translationService: TranslationService) {}

  educationalLevels = signal<EducationalLevelItem[]>([
    {
      titleKey: 'educationalLevels.preschool',
      agesKey: 'educationalLevels.preschoolAges',
      mineducCode: '01-15-0396-42',
      icon: 'fas fa-seedling',
      color: '#927143',
      featuresKeys: [
        'educationalLevels.preschoolFeatures.0',
        'educationalLevels.preschoolFeatures.1',
        'educationalLevels.preschoolFeatures.2'
      ]
    },
    {
      titleKey: 'educationalLevels.primary',
      agesKey: 'educationalLevels.primaryAges',
      mineducCode: '01-15-0397-43',
      icon: 'fas fa-book-open',
      color: '#355c77',
      featuresKeys: [
        'educationalLevels.primaryFeatures.0',
        'educationalLevels.primaryFeatures.1',
        'educationalLevels.primaryFeatures.2'
      ]
    },
    {
      titleKey: 'educationalLevels.secondary',
      agesKey: 'educationalLevels.secondaryAges',
      mineducCode: '01-15-0398-45',
      icon: 'fas fa-lightbulb',
      color: '#3e6a60',
      featuresKeys: [
        'educationalLevels.secondaryFeatures.0',
        'educationalLevels.secondaryFeatures.1',
        'educationalLevels.secondaryFeatures.2'
      ]
    },
    {
      titleKey: 'educationalLevels.highschool',
      agesKey: 'educationalLevels.highschoolAges',
      mineducCode: '01-15-0603-46',
      programCode: '253',
      icon: 'fas fa-graduation-cap',
      color: '#782f3e',
      featuresKeys: [
        'educationalLevels.highschoolFeatures.0',
        'educationalLevels.highschoolFeatures.1',
        'educationalLevels.highschoolFeatures.2'
      ]
    }
  ]);
}
