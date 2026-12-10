export const LANGS = ['ja', 'ko'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ja';

export function isLang(v: string): v is Lang {
  return (LANGS as readonly string[]).includes(v);
}

export const GITHUB_URL = 'https://github.com/seyounnngg';

const ja = {
  htmlTitle: 'クォン セヨン | ポートフォリオ',
  description: 'インフラ・クラウドエンジニア志望 クォン セヨンのポートフォリオ。自宅サーバーで動かしている自作PaaSとインフラの記録。',
  nav: { home: 'トップ', projects: 'プロジェクト', blog: 'ブログ', about: '自己紹介' },
  switchTo: '한국어',
  name: 'クォン セヨン',
  nameSub: 'Kwon Seyoung · 권세영',
  tagline: 'インフラ・クラウドエンジニア志望',
  intro: '自宅のミニPCで自作のPaaS・バックアップ・監視を運用しています。設定はAnsibleでコード化し、作業の手順と結果は手順書（runbook）に残しています。',
  devNoteTitle: '開発の進め方',
  devNote: '実装の多くは生成AI（Claude Code）を使って進めました。私は設計・判断・検証を担当し、AIの作業にはレビュー用エージェントと手順書、本番への変更を防ぐガードを組み合わせています。',
  featured: '主なプロジェクト',
  allProjects: 'プロジェクトの詳細',
  latestPosts: '最新の記事',
  allPosts: '記事一覧',
  themeToLight: 'ライトモードに切り替え',
  themeLight: 'ライト',
  themeDark: 'ダーク',
  themeToDark: 'ダークモードに切り替え',
  github: 'GitHub',
  seeProjects: 'プロジェクトを見る',
  projectsTitle: 'プロジェクト',
  problem: '課題',
  did: 'やったこと',
  result: '結果',
  stack: '使用技術',
  repo: 'リポジトリ',
  repoPrivate: 'リポジトリ非公開',
  site: 'サイト',
  blogTitle: 'ブログ',
  noPosts: 'まだ記事がありません。',
  postLangNote: '',
  draft: '下書き',
  backToBlog: '← ブログ一覧',
  aboutTitle: '自己紹介',
  education: '学歴',
  certifications: '資格',
  languages: '語学',
  skills: '技術スタック',
  tbd: '準備中',
  status: {
    title: 'このサイトは自宅サーバーで動いています',
    subtitle: 'ミニPC 1台（Ubuntu Server）',
    availability: 'サーバー稼働率（監視開始以降・最大7日）',
    services: '稼働中のサービス',
    backup: '最終バックアップ',
    updated: '最終更新',
    operational: 'Operational',
    tz: 'JST',
    stale: 'データの更新が止まっています',
    unavailable: '状態を取得できませんでした',
    loading: '読み込み中…',
  },
  footer: 'このサイトのソースコード',
};

export type Dict = typeof ja;

const ko: Dict = {
  htmlTitle: '권세영 | 포트폴리오',
  description: '인프라·클라우드 엔지니어 지망 권세영의 포트폴리오. 집 서버에서 돌리는 직접 만든 PaaS와 인프라 기록.',
  nav: { home: '홈', projects: '프로젝트', blog: '블로그', about: '자기소개' },
  switchTo: '日本語',
  name: '권세영',
  nameSub: 'Kwon Seyoung · クォン セヨン',
  tagline: '인프라·클라우드 엔지니어 지망',
  intro: '집에 있는 미니 PC에서 직접 만든 PaaS와 백업·모니터링을 운영하고 있습니다. 설정은 Ansible로 코드화하고, 작업 절차와 결과는 런북에 남깁니다.',
  devNoteTitle: '개발 방식',
  devNote: '구현의 많은 부분은 생성형 AI(Claude Code)를 사용해 진행했습니다. 저는 설계·판단·검증을 맡고, AI 작업에는 리뷰용 에이전트와 런북, 운영 환경 변경을 막는 가드를 함께 쓰고 있습니다.',
  featured: '주요 프로젝트',
  allProjects: '프로젝트 자세히 보기',
  latestPosts: '최근 글',
  allPosts: '글 목록',
  themeToLight: '라이트 모드로 바꾸기',
  themeLight: '라이트',
  themeDark: '다크',
  themeToDark: '다크 모드로 바꾸기',
  github: 'GitHub',
  seeProjects: '프로젝트 보기',
  projectsTitle: '프로젝트',
  problem: '문제',
  did: '한 일',
  result: '결과',
  stack: '사용 기술',
  repo: '저장소',
  repoPrivate: '저장소 비공개',
  site: '사이트',
  blogTitle: '블로그',
  noPosts: '아직 글이 없습니다.',
  postLangNote: '일본어 글',
  draft: '초안',
  backToBlog: '← 블로그 목록',
  aboutTitle: '자기소개',
  education: '학력',
  certifications: '자격',
  languages: '언어',
  skills: '기술 스택',
  tbd: '준비 중',
  status: {
    title: '이 사이트는 제 홈서버에서 돌고 있습니다',
    subtitle: '미니 PC 1대 (Ubuntu Server)',
    availability: '서버 가동률 (모니터링 시작 이후·최대 7일)',
    services: '실행 중인 서비스',
    backup: '마지막 백업',
    updated: '최근 갱신',
    operational: 'Operational',
    tz: 'KST',
    stale: '데이터 갱신이 멈춰 있습니다',
    unavailable: '상태를 가져오지 못했습니다',
    loading: '불러오는 중…',
  },
  footer: '이 사이트의 소스 코드',
};

const dicts: Record<Lang, Dict> = { ja, ko };

export function t(lang: Lang): Dict {
  return dicts[lang];
}
