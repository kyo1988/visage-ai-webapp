import { supportPageMetadata } from '@/app/lib/page-metadata';

export function generateMetadata({ params }: { params: { locale: string } }) {
  return supportPageMetadata(params.locale, 'privacy', {
    en: {
      title: 'Privacy Policy | Visage AI: Skin Advisor for iPhone',
      description:
        'The privacy policy of the iPhone app Visage AI: Skin Advisor (App Store ID 6748892785, by Kyoichiro Harada) and of this website: what stays on your device, what is sent, and how to have it deleted.',
    },
    ja: {
      title: 'プライバシーポリシー | Visage AI: Skin Advisor（iPhoneアプリ）',
      description:
        'iPhoneアプリ「Visage AI: Skin Advisor」（App Store ID 6748892785、開発者 Kyoichiro Harada）と公式サイトのプライバシーポリシー。端末内で処理するもの、送信するもの、削除の依頼方法を説明します。',
    },
  });
}

type PrivacyCopy = {
  pageTitle: string;
  updatedAt: string;
  intro: string;
  sections: Array<{
    title: string;
    body?: string;
    bullets?: string[];
  }>;
  contactLabel: string;
  contactEmail: string;
};

const enCopy: PrivacyCopy = {
  pageTitle: 'Privacy Policy',
  updatedAt: 'Last Updated: December 28, 2026',
  intro:
    'This policy covers the Visage AI iPhone app and this website. It explains what is processed on your device, what is sent to us and to the services we use, and how to have it deleted.',
  sections: [
    {
      title: '1. Your Account and Your Records',
      body: 'The app does not ask for your name or email address. It signs you in with an anonymous user ID (Firebase Anonymous Authentication).',
      bullets: [
        'Records saved to our cloud are linked to that user ID. They are not anonymous data: the ID lets the app show your own history.',
        'If you email us, we receive your email address and what you write.',
      ],
    },
    {
      title: '2. Photos and On-Device Analysis',
      bullets: [
        'The camera and photo library are used only when you start an analysis or choose a photo.',
        'Your photo is analysed on your device, with Apple frameworks and Google ML Kit. We do not upload face photos as part of the analysis.',
        'Earlier versions of the app could save a cropped face image and a heatmap to our cloud. Images saved then are not deleted automatically. You can ask us to delete them.',
        'We do not create a template that identifies you as a person.',
        'ML Kit does not send your photos or its results to Google. It does send Google technical information, such as device model and performance data.',
      ],
    },
    {
      title: '3. What Is Saved to Our Cloud',
      body: 'Outside guest mode, the app saves these records under your user ID in Firebase (Google Cloud):',
      bullets: [
        'Readings from each analysis, with the date and technical details about how they were made. An estimated skin age and skin type are still calculated and saved, although the app no longer shows them.',
        'Deep Skin Analysis results.',
        'Personal color and face balance results.',
        'Habits you log (sleep, skincare and UV care), your daily action plans, and items you save.',
        'A record when you use travel features, such as leaving Japan. It holds the country, not your position.',
        'Your consent choices, and how you reached the app (such as a campaign), when known.',
      ],
    },
    {
      title: '4. What Stays on Your Device',
      bullets: [
        'The products in My Routine, with the days you started, added or removed them. This includes product names you type yourself or paste from an AI chat, which are not sent to our servers. It may be part of your device backup.',
        'Readings waiting to be sent, and a short-term copy of the weather.',
        'How each photo was taken: brightness, focus, and the size and angle of the face. For your latest photo, also how the camera picture looked at that moment: brightness, focus, which side was lighter, and where the face was. The app keeps these to compare a photo with your earlier one and to help you take the next one the same way. The camera picture itself is not kept. These are not sent to our servers. They may be part of your device backup.',
        'The day and time you choose for your next photo, and whether you asked for a reminder. The reminder is off unless you turn it on. Your iPhone shows it once, without our servers, and it says nothing about your skin or products. The app also keeps the date of the newest photo you shared, so that you can share only what is new. These are not sent to our servers. They may be part of your device backup.',
        'PDF reports. They are created on your device and leave it only if you share them.',
        'Siri data. Siri access is off unless you turn it on. When it is on, shortcuts you run on your device can read your personal color and face balance results and your latest photo record: the readings, the date, and earlier readings. A shortcut that passes them to another app or service sends them there.',
        'Guest mode does not save analysis history to our cloud.',
      ],
    },
    {
      title: '5. Location',
      body: 'Location is used only if you allow it in iOS, and only while you use the app.',
      bullets: [
        'Weather: your position is sent to our server function, which gets the weather from OpenWeather. We do not add it to your records. If the request fails, our error log may contain the position. Those logs are kept for 30 days.',
        'Nearby places: your position and your latest readings are sent to our server to choose and sort places. Our server does not write them to its logs or add them to your history.',
        'Maps: map images are loaded directly from a map provider (OpenStreetMap or MapTiler), which receives your IP address and the map area you view.',
      ],
    },
    {
      title: '6. App Analytics and Crash Reports',
      bullets: [
        'Firebase Analytics is off until you agree to analytics in the app. You can change this in Settings > Privacy & Consent.',
        'Firebase Crashlytics automatically sends crash reports and device details so that we can fix problems.',
      ],
    },
    {
      title: '7. This Website',
      bullets: [
        'Google Analytics loads on our web pages. Until you accept, it does not set analytics cookies, but Google can still receive basic signals such as your browser type and IP address.',
        'Vercel Web Analytics is cookieless and runs only on /app and the English guides (/learn), only after you accept the updated prompt. We remove URL query strings and fragments before anything is sent. An earlier Google Analytics choice does not turn it on.',
        'This website does not use Meta Pixel.',
        'We do not send photos, readings or app records through these website tools.',
        'You can clear your choice in your browser settings for this site.',
      ],
    },
    {
      title: '8. Services We Use',
      bullets: [
        'Firebase and Google Cloud: sign-in, database, server functions, app settings, analytics and crash reports.',
        'Vercel: hosting for this website and for our server (visage-ai-api.vercel.app), which is operated by Faceless (Visage AI).',
        'Also: OpenWeather (weather), OpenStreetMap or MapTiler (maps), Google ML Kit (on-device face detection), and Google Analytics (this website).',
        'Links to shops and other sites open those sites, which have their own policies. When you open some links, we save a record of the click.',
      ],
    },
    {
      title: '9. Third-Party AI Services',
      bullets: [
        'We do NOT send user data to OpenAI, Anthropic, Google Gemini, or any other third-party AI service.',
        'You can choose to share a photo record yourself. The app first shows everything that will be shared: the readings, the photo dates, earlier readings, whether they can be compared, how a photo differs from the earlier one, such as "darker", and the day you chose for your next photo. You can also add the products in My Routine, with those days. They are left out unless you turn that on each time. The record then goes to the app you choose, such as an AI assistant. It does not include your photo, user ID, estimated age or location.',
        'After you share a record, the terms and privacy policy of the service you chose apply. We cannot see or delete that copy.',
        'Skin analysis runs on your device and does not use cloud AI.',
        'Nearby places are chosen by our own server, without a third-party AI model.',
        'If you add our Visage AI plugin to an AI assistant, the assistant can ask our website general questions about photo readings. It sends only choices from fixed lists, such as "Texture" or "the photo is darker". It is not meant to send your photo, values, dates or messages, and anything outside those lists is refused.',
        'We use those choices only to answer. We do not save them, link them to a person or an app account, or pass them on. Vercel, which hosts this website, keeps technical request logs, such as the time and network address, for a limited time. To stop, remove the plugin from your assistant.',
      ],
    },
    {
      title: '10. Retention and Deletion',
      bullets: [
        'Uninstalling the app removes the data stored on your device. It does not delete records saved in our cloud.',
        'To ask what we hold about you, or to have your cloud records deleted, email us at the address below or use Delete My Data in the app settings.',
        'Because the app does not hold your name or email address, we may ask for details that help us find your records.',
        'Cloud records are not deleted automatically after a fixed period. They stay until they are deleted, and you can ask us to delete them at any time. The consent screen in the app says "30 days", but no automatic deletion is running today.',
      ],
    },
    {
      title: '11. Changes to This Policy',
      body: 'We may update this policy as our service evolves. Material changes will be reflected on this page.',
    },
  ],
  contactLabel: 'Contact',
  contactEmail: 'kyoharada@visageaiconsulting.com',
};

const jaCopy: PrivacyCopy = {
  pageTitle: 'プライバシーポリシー',
  updatedAt: '最終更新日: 2026年12月28日',
  intro:
    'このポリシーは、iPhoneアプリ「Visage AI」とこのウェブサイトが対象です。端末内で処理する情報、当社や利用しているサービスに送る情報、削除の方法を説明します。',
  sections: [
    {
      title: '1. アカウントと記録',
      body: 'アプリでは、氏名やメールアドレスの入力を求めません。匿名のユーザーID（Firebase匿名認証）でログインします。',
      bullets: [
        '当社のクラウドに保存する記録は、このユーザーIDに紐付きます。ご自身の履歴を表示するためであり、匿名化されたデータではありません。',
        'メールでお問い合わせいただいた場合は、メールアドレスと本文を受け取ります。',
      ],
    },
    {
      title: '2. 写真と端末内での分析',
      bullets: [
        'カメラと写真ライブラリは、分析を始めるとき、または写真を選ぶときだけ使います。',
        '写真は、Appleの機能とGoogle ML Kitを使って端末内で分析します。分析のために顔写真をアップロードすることはありません。',
        '以前のバージョンのアプリでは、切り抜いた顔の画像とヒートマップをクラウドに保存することがありました。当時保存した画像は自動では削除されません。削除を依頼できます。',
        '個人を識別するためのテンプレートは作成しません。',
        'ML Kitは、写真や処理結果をGoogleに送信しません。ただし、端末の機種や動作状況などの技術情報をGoogleに送信します。',
      ],
    },
    {
      title: '3. クラウドに保存する情報',
      body: 'ゲストモード以外では、次の記録をユーザーIDに紐付けてFirebase（Google Cloud）に保存します。',
      bullets: [
        '分析ごとの測定値、日時、測定方法に関する技術情報。推定の肌年齢と肌タイプは、アプリでは表示しなくなりましたが、現在も計算して保存しています。',
        'Deep Skin Analysisの結果。',
        'パーソナルカラーと、顔のバランスの結果。',
        '記録した習慣（睡眠、スキンケア、UVケア）、毎日のアクションプラン、保存したアイテム。',
        '旅行向け機能の利用記録（日本からの出国など）。国名を記録し、位置は含みません。',
        '同意の設定と、アプリを知った経路（キャンペーンなど。分かる場合のみ）。',
      ],
    },
    {
      title: '4. 端末内だけに保存する情報',
      bullets: [
        'My Routineの商品と、使い始めた日、加えた日、外した日。ご自身で入力した商品名や、AIとの会話から貼り付けた商品名も含みます。これらの商品名は、当社のサーバーには送りません。端末のバックアップには含まれることがあります。',
        '送信待ちの測定値、天気の一時的な控え。',
        '写真の撮影条件（明るさ、ピント、顔の大きさと向き）。前の写真と比べるために保存します。次も同じように撮れるよう、最後に撮った瞬間のカメラ映像の明るさ、ピント、光の当たる側、顔の位置と大きさと向きも保存します。映像そのものは保存しません。当社のサーバーには送りません。端末のバックアップには含まれることがあります。',
        'ご自身が決めた次の撮影日時と、お知らせを希望したかどうか。お知らせは、ご自身でオンにしない限りオフです。当社のサーバーを通さず、iPhoneが1回だけ表示します。肌や商品のことは表示しません。前回の後の分だけを共有できるように、最後に共有した写真の日付も保存します。どれも当社のサーバーには送りません。端末のバックアップには含まれることがあります。',
        'PDFレポート。端末内で作成し、ご自身で共有しない限り外部に出ません。',
        'Siri用のデータ。Siriとの連携は、ご自身でオンにしない限りオフです。オンにすると、ご自身が実行するショートカットが、パーソナルカラーと顔のバランスの結果、最新の写真の記録（測定値、撮影日、前回の値）を端末内で読み取れます。ショートカットで別のアプリやサービスに渡すと、その内容は渡した先に送られます。',
        'ゲストモードでは、分析の履歴を当社のクラウドに保存しません。',
      ],
    },
    {
      title: '5. 位置情報',
      body: '位置情報は、iOSで許可した場合に、アプリの使用中だけ使います。',
      bullets: [
        '天気: 位置を当社のサーバー機能に送信し、OpenWeatherから天気を取得します。記録には追加しません。取得に失敗した場合は、エラーログに位置が残ることがあります。このログの保存期間は30日です。',
        '近くのお店や施設: 候補を選んで並べるため、位置と最新の測定値を当社のサーバーに送信します。サーバーは、これらをログに書き出さず、履歴にも追加しません。',
        '地図: 地図の画像は、地図の提供元（OpenStreetMapまたはMapTiler）から直接読み込みます。提供元には、IPアドレスと表示した範囲が伝わります。',
      ],
    },
    {
      title: '6. アプリの利用状況と不具合の記録',
      bullets: [
        'Firebase Analyticsは、アプリ内で分析に同意するまでオフです。設定の「Privacy & Consent」で変更できます。',
        'Firebase Crashlyticsは、不具合を直すため、クラッシュの記録と端末の情報を自動で送信します。',
      ],
    },
    {
      title: '7. このウェブサイト',
      bullets: [
        'Google Analyticsを各ページで読み込みます。同意するまで分析用のCookieは使いませんが、ブラウザーの種類やIPアドレスなどの基本的な情報がGoogleに伝わることがあります。',
        'Vercel Web AnalyticsはCookieを使わず、/appと英語のガイド（/learn）だけで、新しい確認画面で同意した後にだけ動きます。URLのクエリ文字列とフラグメントは、送信前に取り除きます。以前のGoogle Analyticsへの同意では有効になりません。',
        'このウェブサイトでは、Meta Pixelを使いません。',
        'これらの仕組みで、写真、測定値、アプリの記録を送ることはありません。',
        '選択内容は、ブラウザーのサイトデータの設定から消去できます。',
      ],
    },
    {
      title: '8. 利用しているサービス',
      bullets: [
        'FirebaseとGoogle Cloud: ログイン、データベース、サーバー機能、アプリの設定、利用状況の分析、クラッシュの記録。',
        'Vercel: このウェブサイトと、Faceless（Visage AI）が運営するサーバー（visage-ai-api.vercel.app）のホスティング。',
        'そのほか: OpenWeather（天気）、OpenStreetMapまたはMapTiler（地図）、Google ML Kit（端末内での顔の検出）、Google Analytics（このウェブサイト）。',
        'お店などへのリンクを開くと、外部のサイトに移動します。移動先には、それぞれのプライバシーポリシーがあります。一部のリンクでは、開いたことを記録します。',
      ],
    },
    {
      title: '9. 第三者AIサービスへの送信',
      bullets: [
        'OpenAI、Anthropic、Google Gemini、その他の第三者AIサービスへユーザーデータを送信しません。',
        '写真の記録は、ご自身の操作で共有できます。渡す前に、共有する内容（測定値、撮影日、以前の値、比べられるかどうか、「前の写真より暗い」などの違いの種類、次の撮影予定日）をすべて表示します。My Routineの商品とその日付も、一緒に渡せます。渡すたびにご自身でオンにしない限り、商品は含みません。記録は、AIアシスタントなど、ご自身が選んだアプリに渡します。写真、ユーザーID、推定年齢、位置情報は含みません。',
        '共有した後の記録には、選んだサービスの規約とプライバシーポリシーが適用されます。当社がその控えを見たり、削除したりすることはできません。',
        '肌の分析は端末内で行い、クラウドのAIは使いません。',
        '近くのお店や施設は当社のサーバーで選び、第三者のAIモデルは使いません。',
        'AIアシスタントにVisage AIのプラグインを追加すると、アシスタントが、写真の測定項目に関する一般的な質問を当社のウェブサイトに送ることがあります。送るのは「なめらかさ」「写真が暗い」など、決まった一覧から選んだ項目だけです。写真、測定値、日付、会話の内容を送る仕組みではなく、一覧にない内容は受け付けません。',
        '選ばれた項目は、回答のためだけに使います。保存、個人やアプリのアカウントとの紐付け、第三者への提供はしません。このウェブサイトをホスティングするVercelには、日時やネットワークアドレスなどの技術的なアクセス記録が一定期間残ります。利用をやめるには、アシスタントからプラグインを削除してください。',
      ],
    },
    {
      title: '10. 保存期間と削除',
      bullets: [
        'アプリを削除すると、端末内のデータは消えます。クラウドに保存した記録は消えません。',
        '保存している情報の確認や、クラウドの記録の削除を希望する場合は、下のメールアドレス、またはアプリの設定の「Delete My Data」からご連絡ください。',
        'アプリでは氏名やメールアドレスを保存していないため、記録を特定するための情報をお尋ねすることがあります。',
        'クラウドの記録には、一定期間で自動的に削除する仕組みがありません。削除するまで残り、削除はいつでも依頼できます。アプリの同意画面には「30 days」（30日）と表示されますが、現在、自動削除は行っていません。',
      ],
    },
    {
      title: '11. 本ポリシーの変更',
      body: '本ポリシーは、サービスの変更に伴い更新する場合があります。重要な変更は、このページに反映します。',
    },
  ],
  contactLabel: 'お問い合わせ',
  contactEmail: 'kyoharada@visageaiconsulting.com',
};

export default function PrivacyPolicyPage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  const isJa = locale === 'ja';
  const copy = isJa ? jaCopy : enCopy;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8 font-sans text-gray-800">
      <div className="w-full max-w-3xl rounded-lg bg-white p-8 shadow-md md:p-12">
        <a
          href="/app"
          className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 hover:text-indigo-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span aria-hidden="true">←</span>
          {isJa ? 'Visage AIに戻る' : 'Back to Visage AI'}
        </a>
        <header className="mb-6 border-b pb-6">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            {copy.pageTitle}
          </h1>
          <p className="mt-2 text-gray-500">{copy.updatedAt}</p>
        </header>

        <div className="space-y-6 text-base leading-relaxed">
          <p>{copy.intro}</p>

          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-2xl font-semibold text-gray-900">
                {section.title}
              </h2>
              {section.body ? <p>{section.body}</p> : null}
              {section.bullets ? (
                <ul className="mt-2 list-inside list-disc space-y-1 pl-4">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-gray-900">
              {copy.contactLabel}
            </h2>
            <p>
              <a
                href={`mailto:${copy.contactEmail}`}
                className="text-blue-600 hover:underline"
              >
                {copy.contactEmail}
              </a>
            </p>
            <p className="mt-4 flex flex-wrap gap-x-6">
              <a href="/en/dsr" className="inline-flex min-h-11 items-center text-blue-600 hover:underline">
                {isJa ? 'データの開示・削除の依頼（英語）' : 'Ask for your data or its deletion'}
              </a>
              <a href={`/${isJa ? 'ja' : 'en'}/terms`} className="inline-flex min-h-11 items-center text-blue-600 hover:underline">
                {isJa ? 'プラグイン利用規約' : 'Plugin terms'}
              </a>
              <a href={`/${isJa ? 'en' : 'ja'}/privacy`} hrefLang={isJa ? 'en' : 'ja'} lang={isJa ? 'en' : 'ja'} className="inline-flex min-h-11 items-center text-blue-600 hover:underline">
                {isJa ? 'Privacy Policy in English' : '日本語のプライバシーポリシー'}
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
