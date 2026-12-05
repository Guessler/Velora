import { Injectable } from '@nestjs/common';
import { slugify } from 'transliteration';

@Injectable()
export class TranslateService {
  /**
   * Транслитерация названия для технического поля titleEn:
   * «деревянный дом» → «dereviany_dom».
   */
  translateToEn(title: string): string {
    return slugify(title, { lowercase: true, separator: '_' })
      .replace(/ya/g, 'ia')
      .replace(/(.)\1+/g, '$1')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '');
  }
}
