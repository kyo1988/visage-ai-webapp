import { supportPageMetadata } from '@/app/lib/page-metadata';

// The page is in English at both addresses, so /en/dsr is the original.
export function generateMetadata({ params }: { params: { locale: string } }) {
  return supportPageMetadata(params.locale, 'dsr', {
    en: {
      title: 'Ask for Your Data or Its Deletion | Visage AI: Skin Advisor',
      description:
        'Ask for a copy of the data the iPhone app Visage AI: Skin Advisor (App Store ID 6748892785) saved for you, or ask us to delete it.',
    },
  });
}

export default function DataRequestLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
