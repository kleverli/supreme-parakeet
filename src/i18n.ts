import { createI18n } from 'vue-i18n';
import en from './locales/en';
import zh from './locales/zh';

// Type-safety for messages
type MessageSchema = typeof en;

const i18n = createI18n<[MessageSchema], 'en' | 'zh'>({
  legacy: false, // Use Composition API
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    zh
  }
});

export default i18n;
