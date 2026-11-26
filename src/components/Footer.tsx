import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="section-container flex flex-col items-center gap-4 text-center md:flex-row md:justify-between">
        <div className="font-mono text-xs text-muted-gray">
          {t('footer.nexus')}
        </div>
        <div className="font-mono text-xs text-muted-gray/60">
          © {new Date().getFullYear()} {t('footer.designed')}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}

