import { Component, createContext, ReactNode } from 'react';
import { Language, translations, Translations } from '../locales/translations';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: translations.en,
});

interface LanguageProviderProps {
  children: ReactNode;
}

interface LanguageProviderState {
  language: Language;
}

const SEO_META_BY_LANG: Record<Language, { title: string; description: string }> = {
  en: {
    title: 'Skipli Canvas — AI Website Builder for Restaurants & Businesses',
    description:
      'Design, customize, and publish responsive restaurant websites in minutes from natural descriptions. Visual inline editing with clean HTML & Tailwind CSS export.',
  },
  vi: {
    title: 'Skipli Canvas — Trình dựng trang web với công nghệ AI',
    description:
      'Khởi tạo và tinh chỉnh giao diện website nhanh chóng từ mô tả thực tế. Trực quan, dễ dùng và làm chủ mã nguồn.',
  },
};

export class LanguageProvider extends Component<LanguageProviderProps, LanguageProviderState> {
  constructor(props: LanguageProviderProps) {
    super(props);
    const saved = typeof window !== 'undefined' ? localStorage.getItem('skipli_landing_lang') : null;
    const initialLang: Language = saved === 'vi' || saved === 'en' ? saved : 'en';

    this.state = {
      language: initialLang,
    };
  }

  private syncDocumentMeta(lang: Language): void {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.title = SEO_META_BY_LANG[lang].title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', SEO_META_BY_LANG[lang].description);
    }
  }

  componentDidMount(): void {
    this.syncDocumentMeta(this.state.language);
  }

  setLanguage = (lang: Language): void => {
    this.setState({ language: lang }, () => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('skipli_landing_lang', lang);
      }
      this.syncDocumentMeta(lang);
    });
  };

  render(): ReactNode {
    const { language } = this.state;
    const contextValue: LanguageContextType = {
      language,
      setLanguage: this.setLanguage,
      t: translations[language],
    };

    return (
      <LanguageContext.Provider value={contextValue}>
        {this.props.children}
      </LanguageContext.Provider>
    );
  }
}
