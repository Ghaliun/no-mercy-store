import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { currentLanguage, switchLanguage, t } = useTranslation();

  const handleLanguageSwitch = (lang: 'ar' | 'en') => {
    switchLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
    // Update document direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4" />
      <Button
        onClick={() => handleLanguageSwitch('ar')}
        variant={currentLanguage === 'ar' ? 'default' : 'outline'}
        size="sm"
        className={currentLanguage === 'ar' ? 'bg-red-600 hover:bg-red-700' : ''}
      >
        العربية
      </Button>
      <Button
        onClick={() => handleLanguageSwitch('en')}
        variant={currentLanguage === 'en' ? 'default' : 'outline'}
        size="sm"
        className={currentLanguage === 'en' ? 'bg-red-600 hover:bg-red-700' : ''}
      >
        English
      </Button>
    </div>
  );
}
