import { Component, computed, signal } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-institutional-info',
  imports: [],
  templateUrl: './institutional-info.html',
  styleUrl: './institutional-info.css'
})
export class InstitutionalInfo {
  constructor(public translationService: TranslationService) {}

  protected readonly content = computed(() => {
    // Parte del texto de valores también está incluido en la misión publicada.
    const [mission, ...valuesSections] = this.translationService.t('institutional.missionText').split('\n\n');
    const [heading, ...missionValues] = valuesSections.join('\n').split('\n');
    const valuesText = this.translationService.t('institutional.valuesText').split('\n');
    const introduction: string[] = [];
    const values: { name: string; description: string }[] = [];

    for (const line of new Set([...missionValues, ...valuesText])) {
      const separator = line.indexOf(': ');
      if (separator === -1) {
        introduction.push(line);
      } else {
        values.push({ name: line.slice(0, separator), description: line.slice(separator + 2) });
      }
    }

    return {
      mission,
      valuesHeading: heading || this.translationService.t('institutional.values'),
      introduction,
      values
    };
  });

  protected readonly features = signal<string[]>([
    'features.educationQuality',
    'features.facilities',
    'features.teachers',
    'features.technology',
    'features.extracurricular',
    'features.personalized',
    'features.values',
    'features.comprehensive'
  ]);
}
