import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';
import { translations } from '../../../translations';

// Returns the language context plus the translation dictionary for the active language.
export const useLang = () => {
  const ctx = useContext(LanguageContext);
  return { ...ctx, t: translations[ctx.lang] };
};
