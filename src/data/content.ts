export type Lang = 'en' | 'ja';
export type PageId = 'home' | 'products' | 'company' | 'contact' | 'privacy';

/**
 * Set to `false` once Hayford International GK registration (登記) is finalized
 * to remove the "Pending Incorporation / 設立準備中" badge from the Company Profile.
 */
export const PENDING_INCORPORATION = true;

export const COMPANY_FACTS = {
  email: 'info@hayfordinternational.com',
  en: {
    name: 'Hayford International GK',
    statusNote: 'Pending Incorporation (設立準備中)',
    members: 'Jack Williams Hayford IV, Andy Lawson',
    address: '2-5-9 Kozunomori, Narita-shi, Chiba 286-0048, Japan',
    activities:
      'Cloud-based LMS software development and licensing, educational publishing, mobile learning applications, and academic curriculum consulting.',
  },
  ja: {
    name: '合同会社ヘイフォード・インターナショナル',
    statusNote: '設立準備中',
    members: 'ジャック・ウィリアムズ・ヘイフォード4世（Jack Williams Hayford IV）、アンディ・ローソン（Andy Lawson）',
    address: '〒286-0048 千葉県成田市公津の杜2-5-9',
    activities:
      'クラウド型学習管理システム（LMS）の開発・ライセンス提供、教育出版、モバイル学習アプリケーションの開発・運営、および学術カリキュラム・コンサルティング',
  },
};

export const SITE_COPY = {
  en: {
    skipLink: 'Skip to main content',
    brandAlt: 'Hayford International GK',
    navLabel: 'Primary',
    langToggleLabel: '日本語',
    langToggleAria: 'Switch language to Japanese',
    nav: {
      home: 'Overview',
      products: 'Products & Services',
      company: 'Company Profile',
      contact: 'Contact',
      privacy: 'Privacy Policy',
    },
    home: {
      eyebrow: 'Japan-Based EdTech & Academic Publishing',
      title: 'Institutional Software & Curriculum for Language Education',
      lead: 'Hayford International GK designs, publishes, and operates cloud learning platforms, mobile study applications, and university-grade academic textbooks for schools and higher-education institutions.',
      ctaPrimary: 'Explore Products & Services',
      ctaSecondary: 'Company Profile',
      flagship: {
        badge: 'Flagship Platform',
        name: 'My English Hub',
        desc: 'Our primary multi-tenant AI-assisted LMS for university EAP/ESL departments and institutional language programs.',
        cta: 'Visit myenghub.com',
      },
      pillarsTitle: 'Core Capabilities',
      pillars: [
        {
          title: 'Multi-Tenant Cloud LMS (My English Hub)',
          desc: 'Institution-scoped learning management at myenghub.com, with longitudinal student error analytics and AI-assisted instructional workflows built for EAP and ESL programs.',
        },
        {
          title: 'Mobile Learning Apps',
          desc: 'Cross-platform spaced-repetition vocabulary tools on iOS and Android synchronized with classroom syllabi.',
        },
        {
          title: 'Academic Publishing',
          desc: 'Print and digital university textbook series engineered around scaffolded academic listening, reading, and critical writing.',
        },
      ],
      trustTitle: 'Built for Institutional Procurement & Compliance',
      trustBody:
        'Based in the Greater Tokyo Area, Hayford International GK supports university language departments, secondary schools, and educational publishers with transparent Japanese corporate governance and APPI-aligned data handling.',
    },
    products: {
      title: 'Products & Services',
      lead: 'Integrated software platforms and academic publications developed and operated by Hayford International GK.',
      items: [
        {
          category: 'Flagship Cloud LMS Platform',
          name: 'My English Hub',
          logo: '/assets/myenghub-wordmark-horizontal.svg',
          logoAlt: 'My English Hub',
          isFlagship: true,
          url: 'https://myenghub.com',
          urlLabel: 'myenghub.com',
          summary:
            'A multi-tenant, AI-assisted Learning Management System built specifically for English for Academic Purposes (EAP), ESL programs, and institutional language departments.',
          highlights: [
            'Institutional tenant isolation with role-based access for administrators, instructors, and students',
            'Automated linguistic error logging and longitudinal learner profiles',
            'Integrated writing, speaking, grammar, and diagnostic assessment modules',
          ],
        },
        {
          category: 'Mobile Application (iOS & Android)',
          name: 'Vocab Lab / Vocab Hub',
          url: null,
          urlLabel: 'iOS & Android',
          summary:
            'A spaced-repetition mobile vocabulary application designed to help students master academic and general English lexis efficiently across devices.',
          highlights: [
            'Adaptive spaced-repetition scheduling tuned for long-term retention',
            'Seamless class word-bank synchronization with My English Hub',
            'Distraction-free mobile interface for daily self-study',
          ],
        },
        {
          category: 'Academic Publishing',
          name: 'Lecture Lab & ARC Series',
          url: null,
          urlLabel: 'Print & Digital Editions',
          summary:
            'Original print and digital academic textbook series authored for university EAP/ESL courses, bridging structured classroom instruction with digital practice.',
          highlights: [
            'Lecture Lab: Academic listening, note-taking, and lecture comprehension series',
            'ARC: Academic reading, vocabulary, and critical response curriculum',
            'Available in institutional print editions and interactive digital formats',
          ],
        },
      ],
    },
    company: {
      title: 'Company Profile',
      lead: 'Corporate registration details and governance information for Hayford International GK.',
      labels: {
        companyName: 'Company Name',
        status: 'Registration Status',
        members: 'Managing Members',
        address: 'Head Office',
        activities: 'Business Activities',
        email: 'Contact Email',
      },
      noteTitle: 'Institutional & Vendor Verification',
      noteBody:
        'For university procurement registration, banking verification, or Apple App Store / Google Play developer inquiries, please contact info@hayfordinternational.com.',
    },
    contact: {
      title: 'Contact Us',
      lead: 'Reach our team regarding institutional licensing, university textbook adoption, or corporate inquiries.',
      directLabel: 'Direct Email',
      officeLabel: 'Head Office',
      formHeading: 'Send an Inquiry',
      fields: {
        name: 'Full Name',
        organization: 'Institution / Company (Optional)',
        email: 'Email Address',
        emailHint: 'Format: name@institution.edu',
        topic: 'Inquiry Topic',
        topics: [
          { value: 'Institutional LMS', label: 'My English Hub — Institutional Licensing' },
          { value: 'Academic Publishing', label: 'Lecture Lab & ARC — Textbook Adoption' },
          { value: 'Mobile Apps', label: 'Vocab Lab / Vocab Hub — Mobile Apps' },
          { value: 'Corporate & Legal', label: 'Corporate, Banking, or Procurement Inquiry' },
        ],
        message: 'Message',
        messageHint: 'Minimum 10 characters.',
        submit: 'Send Message',
        submitting: 'Sending…',
      },
      errors: {
        name: 'Please enter your full name.',
        email: 'Enter a valid email address (e.g., name@institution.edu).',
        message: 'Please enter a message of at least 10 characters.',
      },
      successTitle: 'Inquiry Received',
      successBody:
        'Thank you for contacting Hayford International GK. Your message has been sent to info@hayfordinternational.com.',
      sendAnother: 'Send another inquiry',
    },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last Updated: December 2, 2026',
      lead: 'Hayford International GK ("the Company") handles personal information in strict compliance with Japan’s Act on the Protection of Personal Information (APPI / 個人情報保護法) and applicable international standards.',
      sections: [
        {
          heading: '1. Scope & Business Operator',
          body: 'This Privacy Policy applies to the corporate website hayfordinternational.com, our institutional LMS platform (My English Hub), our mobile applications (Vocab Lab / Vocab Hub) distributed via Apple App Store and Google Play, and our academic publishing services. Operator: Hayford International GK, 2-5-9 Kozunomori, Narita-shi, Chiba 286-0048, Japan.',
        },
        {
          heading: '2. Information We Collect',
          body: 'Corporate Inquiries: Name, organization, email address, and inquiry contents submitted via our contact form or email. Institutional LMS (My English Hub): Account identifiers (name, institutional email, role), course enrollment, submitted coursework, and study telemetry authorized by the contracting school or university. Mobile Applications (Vocab Lab / Vocab Hub): Account sign-in credentials, vocabulary study progress, and essential crash/diagnostic logs required for app stability. We do not sell personal data or serve third-party behavioral advertising in our educational apps.',
        },
        {
          heading: '3. Purpose of Use',
          body: 'Personal data is used strictly to: (a) respond to corporate, procurement, and support inquiries; (b) deliver, maintain, and secure LMS and mobile learning services under institutional contracts; (c) synchronize student study progress and instructor gradebooks; and (d) fulfill legal and regulatory obligations.',
        },
        {
          heading: '4. Institutional Data Processing & Third-Party Provision',
          body: 'For school and university deployments, Hayford International GK processes student data solely under the instruction and academic oversight of the contracting institution. We do not disclose personal information to third parties except with user/institutional consent, as required by Japanese law, or to vetted infrastructure sub-processors (such as cloud hosting and transactional email providers) bound by confidentiality and security agreements.',
        },
        {
          heading: '5. Security Control Measures & Retention',
          body: 'We implement technical and organizational safeguards including HTTPS/TLS encryption in transit, tenant-isolated access controls, and least-privilege credential management. Personal data is retained only as long as necessary for the stated educational or contractual purpose and deleted upon institutional request or account closure.',
        },
        {
          heading: '6. User Rights & Contact Desk (APPI & App Store / Google Play)',
          body: 'Users and contracting institutions may request disclosure, correction, suspension of use, or deletion of personal data—including mobile app account deletion—at any time by contacting our Privacy Desk at info@hayfordinternational.com.',
        },
      ],
    },
    footer: {
      tagline: 'EdTech Software & Academic Publishing — Based in the Greater Tokyo Area',
      rights: 'Hayford International GK. All rights reserved.',
    },
  },
  ja: {
    skipLink: 'メインコンテンツへスキップ',
    brandAlt: '合同会社ヘイフォード・インターナショナル',
    navLabel: 'メイン',
    langToggleLabel: 'English',
    langToggleAria: 'Switch language to English',
    nav: {
      home: 'ホーム',
      products: '事業内容・プロダクト',
      company: '会社概要',
      contact: 'お問い合わせ',
      privacy: 'プライバシーポリシー',
    },
    home: {
      eyebrow: '日本拠点のエドテック・学術出版企業',
      title: '教育機関向けクラウドLMSと学術教材の開発・出版',
      lead: '合同会社ヘイフォード・インターナショナル（Hayford International GK）は、大学・高等学校等の教育機関向けに、クラウド型学習管理システム、モバイル学習アプリ、および学術英語教科書を開発・提供しています。',
      ctaPrimary: '事業内容・プロダクトを見る',
      ctaSecondary: '会社概要',
      flagship: {
        badge: '主力プラットフォーム',
        name: 'My English Hub',
        desc: '大学EAP・ESL部門および教育機関向けに開発した、AI支援機能付きマルチテナント型クラウドLMSです。',
        cta: 'myenghub.com を見る',
      },
      pillarsTitle: '主な事業領域',
      pillars: [
        {
          title: 'マルチテナント型クラウドLMS（My English Hub）',
          desc: 'myenghub.com にて展開する教育機関単位の学習管理、自動エラー分析、AI教員支援ワークフローを提供します。',
        },
        {
          title: 'モバイル学習アプリケーション',
          desc: '間隔反復（Spaced Repetition）アルゴリズムを採用したiOS / Android向け語彙学習アプリを展開し、授業シラバスと連携します。',
        },
        {
          title: '学術出版（紙媒体・デジタル教材）',
          desc: '大学・専門教育向けのリスニング・リーディング・アカデミックライティング教材シリーズを制作・出版しています。',
        },
      ],
      trustTitle: '教育機関の調達基準・個人情報保護法に準拠',
      trustBody:
        '首都圏（東京圏）を拠点に、日本の大学・教育機関の調達要件、銀行取引審査、および改正個人情報保護法（APPI）に適合した透明性の高い法人運営とデータ管理体制を維持しています。',
    },
    products: {
      title: '事業内容・プロダクト',
      lead: '合同会社ヘイフォード・インターナショナルが企画・開発・運営するソフトウェアおよび出版物の一覧です。',
      items: [
        {
          category: '主力クラウドLMSプラットフォーム',
          name: 'My English Hub',
          logo: '/assets/myenghub-wordmark-horizontal.svg',
          logoAlt: 'My English Hub',
          isFlagship: true,
          url: 'https://myenghub.com',
          urlLabel: 'myenghub.com',
          summary:
            '大学EAP・ESLプログラムおよび教育機関向けに設計された、AI支援機能付きマルチテナント型学習管理システム（LMS）です。',
          highlights: [
            '教育機関ごとの完全なテナント分離と、管理者・教員・学生別の権限管理',
            '学習者の誤答傾向の自動記録と継続的な習熟度プロファイル',
            'ライティング・スピーキング・文法・診断テストの統合モジュール',
          ],
        },
        {
          category: 'モバイルアプリ（iOS / Android）',
          name: 'Vocab Lab / Vocab Hub',
          url: null,
          urlLabel: 'iOS & Android 対応',
          summary:
            '学術語彙および基礎英語の定着を支援する、間隔反復方式のモバイル語彙学習アプリケーションです。',
          highlights: [
            '記憶定着に最適化された間隔反復（Spaced Repetition）スケジュール',
            'My English Hub のクラス語彙リストとのシームレスな同期',
            '通学・スキマ時間での反復学習に適したシンプルな操作性',
          ],
        },
        {
          category: '学術出版',
          name: 'Lecture Lab & ARC シリーズ',
          url: null,
          urlLabel: '書籍版・デジタル版',
          summary:
            '大学の学術英語（EAP/ESL）授業向けに開発されたオリジナル教科書シリーズです。紙媒体とデジタル教材の双方で展開しています。',
          highlights: [
            'Lecture Lab：学術講義のリスニング、ノートテイキング、講義理解に特化した教材',
            'ARC：アカデミック・リーディング、語彙、批判的思考力を養う教材',
            '教育機関向け書籍版およびインタラクティブ・デジタル版を提供',
          ],
        },
      ],
    },
    company: {
      title: '会社概要',
      lead: '合同会社ヘイフォード・インターナショナルの定款に基づく法人情報です。',
      labels: {
        companyName: '商号',
        status: '設立状況',
        members: '代表社員',
        address: '本店所在地',
        activities: '事業内容',
        email: '連絡先メールアドレス',
      },
      noteTitle: '教育機関・法人審査窓口',
      noteBody:
        '大学・学校法人の取引先登録、法人口座審査、および Apple App Store / Google Play デベロッパー登録に関する確認事項は、info@hayfordinternational.com までご連絡ください。',
    },
    contact: {
      title: 'お問い合わせ',
      lead: 'LMSの導入相談、教科書のご採用、法人取引に関するお問い合わせは以下のフォームまたはメールにて承ります。',
      directLabel: '代表メールアドレス',
      officeLabel: '所在地',
      formHeading: 'お問い合わせフォーム',
      fields: {
        name: 'お名前',
        organization: '貴校・貴社名（任意）',
        email: 'メールアドレス',
        emailHint: '例: name@institution.ac.jp',
        topic: 'お問い合わせ種別',
        topics: [
          { value: 'Institutional LMS', label: 'My English Hub（教育機関向けLMS導入）' },
          { value: 'Academic Publishing', label: 'Lecture Lab / ARC（教科書・教材採用）' },
          { value: 'Mobile Apps', label: 'Vocab Lab / Vocab Hub（モバイルアプリ）' },
          { value: 'Corporate & Legal', label: '法人取引・事務・その他のお問い合わせ' },
        ],
        message: 'お問い合わせ内容',
        messageHint: '10文字以上でご入力ください。',
        submit: '送信する',
        submitting: '送信中…',
      },
      errors: {
        name: 'お名前を入力してください。',
        email: '有効なメールアドレスを入力してください（例: name@institution.ac.jp）。',
        message: 'お問い合わせ内容は10文字以上で入力してください。',
      },
      successTitle: 'お問い合わせを受け付けました',
      successBody:
        'ご連絡ありがとうございます。内容は info@hayfordinternational.com 宛に送信されました。担当者より折り返しご連絡いたします。',
      sendAnother: '別のお問い合わせを送る',
    },
    privacy: {
      title: 'プライバシーポリシー',
      updated: '最終改定日：2026年12月2日',
      lead: '合同会社ヘイフォード・インターナショナル（以下「当社」）は、日本の個人情報の保護に関する法律（個人情報保護法 / APPI）および関連法令を遵守し、取得した個人情報を適切に取り扱います。',
      sections: [
        {
          heading: '1. 適用範囲および事業者情報',
          body: '本ポリシーは、当社コーポレートサイト（hayfordinternational.com）、教育機関向けLMS「My English Hub」、Apple App Store および Google Play にて配信するモバイルアプリ「Vocab Lab / Vocab Hub」、ならびに学術出版サービスに適用されます。事業者名：合同会社ヘイフォード・インターナショナル（所在地：〒286-0048 千葉県成田市公津の杜2-5-9）。',
        },
        {
          heading: '2. 取得する情報',
          body: 'お問い合わせ情報：お名前、所属機関・会社名、メールアドレス、お問い合わせ内容。LMS（My English Hub）：導入教育機関の指示に基づき取得するアカウント識別情報（氏名、所属メールアドレス、権限）、履修情報、課題提出データおよび学習ログ。モバイルアプリ（Vocab Lab / Vocab Hub）：ログイン認証情報、語彙学習の進捗データ、アプリの安定稼働に必要なクラッシュ・診断情報。当社は教育用アプリにおいて第三者による行動ターゲティング広告の配信や個人データの販売を行いません。',
        },
        {
          heading: '3. 利用目的',
          body: '取得した個人情報は、(a) お問い合わせへの回答および資料送付、(b) 教育機関との契約に基づくLMSおよびモバイル学習サービスの提供・保守・セキュリティ確保、(c) 学習進捗および成績管理の同期、(d) 法令に基づく対応のみを目的として利用します。',
        },
        {
          heading: '4. 教育機関データの取扱いおよび第三者提供',
          body: '学校・大学等の教育機関における利用に際して、当社は契約機関の教育上の管理・指示の範囲内でのみ学習者データを取り扱います。法令に基づく場合、本人または契約機関の同意がある場合、ならびに適切な守秘義務・安全管理契約を締結した業務委託先（クラウド基盤やメール配信事業者等）を除き、第三者に個人情報を提供いたしません。',
        },
        {
          heading: '5. 安全管理措置および保管期間',
          body: '当社は通信の暗号化（HTTPS/TLS）、テナント単位のアクセス制御、最小権限による認証情報管理などの技術的・組織的安全管理措置を講じています。個人情報は利用目的に必要な期間のみ保持し、契約終了時または削除要請に応じて適切に消去します。',
        },
        {
          heading: '6. 開示・訂正・削除請求およびお問い合わせ窓口',
          body: 'ご本人または契約教育機関からの個人情報の開示、訂正、利用停止、削除（モバイルアプリのアカウント削除請求を含む）のご要望は、info@hayfordinternational.com までご連絡ください。',
        },
      ],
    },
    footer: {
      tagline: 'エドテック開発・学術出版 — 東京圏（首都圏）拠点',
      rights: 'Hayford International GK. All rights reserved.',
    },
  },
} as const;
