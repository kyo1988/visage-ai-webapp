import { supportPageMetadata } from '@/app/lib/page-metadata';

type Copy = { title: string; updated: string; sections: { title: string; body: string }[]; back: string };

const en: Copy = {
  title: 'Terms for the Visage AI Plugin',
  updated: 'Last Updated: December 23, 2026',
  back: 'Back to Visage AI',
  sections: [
    {
      title: '1. What This Covers',
      body: 'These terms cover the Visage AI plugin for AI assistants and the public service it uses on this website. Visage AI Consulting provides both, free of charge. The iPhone app has its own terms on the App Store.',
    },
    {
      title: '2. What It Does',
      body: 'It gives general information about Visage AI photo readings: what each one describes, how photo conditions can change it, and when two results can be compared. It does not see your photos or connect to your app records.',
    },
    {
      title: '3. Not Medical Advice',
      body: 'The information is cosmetic. It is not a medical test, diagnosis or treatment advice. If something about your skin worries you, ask a health professional.',
    },
    {
      title: '4. Your AI Assistant',
      body: 'Your assistant writes the answers you read, and it can make mistakes. The terms and privacy policy of that assistant apply to your use of it, including anything you paste or attach there.',
    },
    {
      title: '5. Fair Use',
      body: 'Do not try to disrupt the service, get around its limits, or present its answers as medical advice. The Visage AI name and icon may not be used to suggest that we made or approved something else.',
    },
    {
      title: '6. Changes and Availability',
      body: 'We may change, pause or end the service, and we may update these terms on this page. The service is provided as is. Nothing here limits rights that the law gives you and that cannot be waived.',
    },
    {
      title: '7. Privacy and Contact',
      body: 'Our Privacy Policy explains what is processed. For questions, use the contact page.',
    },
  ],
};

const ja: Copy = {
  title: 'Visage AIプラグイン利用規約',
  updated: '最終更新日: 2026年12月23日',
  back: 'Visage AIに戻る',
  sections: [
    {
      title: '1. 対象',
      body: 'この規約は、AIアシスタント向けのVisage AIプラグインと、それがこのウェブサイト上で使う公開サービスに適用します。どちらもVisage AI Consultingが無料で提供します。iPhoneアプリには、App Storeの規約が別に適用されます。',
    },
    {
      title: '2. できること',
      body: 'Visage AIの写真の測定項目について、それぞれが表すもの、撮影条件による変わり方、2つの結果を比べられる場合を、一般的な情報としてお伝えします。写真を見たり、アプリの記録に接続したりすることはありません。',
    },
    {
      title: '3. 医療上の助言ではありません',
      body: '内容は美容の参考情報です。医療検査、診断、治療の助言ではありません。肌について気になることがある場合は、医療の専門家に相談してください。',
    },
    {
      title: '4. お使いのAIアシスタント',
      body: '回答の文章はAIアシスタントが作成し、誤りを含むことがあります。アシスタントの利用と、そこに貼り付けたり添付したりした内容には、そのサービスの規約とプライバシーポリシーが適用されます。',
    },
    {
      title: '5. 適切な利用',
      body: 'サービスを妨害すること、制限を回避すること、回答を医療上の助言として示すことはしないでください。Visage AIの名称とアイコンを、当社が作成または承認したと誤解させる形で使うことはできません。',
    },
    {
      title: '6. 変更と提供',
      body: 'サービスの内容を変更、休止、終了することがあります。この規約を更新する場合は、このページに掲載します。サービスは現状のまま提供します。法律で認められ、放棄できない権利を制限するものではありません。',
    },
    {
      title: '7. プライバシーとお問い合わせ',
      body: '処理する情報は、プライバシーポリシーで説明しています。ご質問は、お問い合わせページからご連絡ください。',
    },
  ],
};

export function generateMetadata({ params }: { params: { locale: string } }) {
  return supportPageMetadata(params.locale, 'terms', {
    en: {
      title: `${en.title} | Visage AI: Skin Advisor`,
      description:
        'Terms for the Visage AI Photo Record plugin for AI assistants and the public read-only service behind it, provided by Visage AI Consulting.',
    },
    ja: {
      title: `${ja.title} | Visage AI: Skin Advisor`,
      description:
        'AIアシスタント向けプラグイン「Visage AI Photo Record」と、その公開の読み取り専用サービスの利用規約です。提供元はVisage AI Consultingです。',
    },
  });
}

export default function PluginTermsPage({ params }: { params: { locale: string } }) {
  const isJa = params.locale === 'ja';
  const copy = isJa ? ja : en;
  const link = 'inline-flex min-h-11 items-center text-blue-600 hover:underline';
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-8 font-sans text-gray-800">
      <div className="w-full max-w-3xl rounded-lg bg-white p-8 shadow-md md:p-12">
        <a href="/app" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline">
          <span aria-hidden="true">←</span>
          {copy.back}
        </a>
        <header className="mb-6 border-b pb-6">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{copy.title}</h1>
          <p className="mt-2 text-gray-500">{copy.updated}</p>
        </header>
        <div className="space-y-6 text-base leading-relaxed">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-2xl font-semibold text-gray-900">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <p className="flex flex-wrap gap-x-6">
            <a className={link} href={`/${isJa ? 'ja' : 'en'}/privacy`}>
              {isJa ? 'プライバシーポリシー' : 'Privacy Policy'}
            </a>
            <a className={link} href={`/${isJa ? 'ja' : 'en'}/contact`}>
              {isJa ? 'お問い合わせ' : 'Contact'}
            </a>
            <a className={link} href={`/${isJa ? 'en' : 'ja'}/terms`} hrefLang={isJa ? 'en' : 'ja'} lang={isJa ? 'en' : 'ja'}>
              {isJa ? 'These terms in English' : '日本語の利用規約'}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
