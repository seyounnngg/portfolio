// Project write-ups. Every figure here comes from the repositories or the
// server runbook (dates are when the figure was recorded).
import type { Lang } from './i18n';

export type Project = {
  id: string;
  title: string;
  summary: string;
  problem: string[];
  did: string[];
  result: string[];
  stack: string[];
  repoUrl?: string;
  siteUrl?: string;
};

const ja: Project[] = [
  {
    id: 'devops-hub',
    title: 'DevOps Hub — 自作PaaS',
    summary: 'GitHubのリポジトリを選ぶだけで、ビルドからHTTPS付きのサブドメイン公開まで自動で行うデプロイ基盤。',
    problem: [
      'アプリを公開するには、Dockerfile・コンテナ・リバースプロキシ・証明書をそれぞれ用意する必要がある。これをpushだけで済ませたかった。',
      '最初に動かしていた古いノートPCでは、SSHがインターネットに露出していて外部からのログイン失敗が1,868件記録されていた。',
    ],
    did: [
      'GitHub OAuthでログイン → リポジトリ選択 → フレームワーク自動判定 → Dockerfile自動生成（12テンプレート）→ ビルド → コンテナ起動 → Nginx Proxy Manager APIでサブドメインとLet’s Encrypt証明書を設定、までを自動化。',
      'pushのWebhookで自動再デプロイ。新しいコンテナが起動してからポートを切り替える無停止デプロイ、プロジェクト単位のロック（同時実行は409）、削除時のプロキシ・証明書・DBレコードの後片付けを実装。',
      '利用できるGitHubアカウントを許可リストに限定（リストが空なら誰も入れない fail-closed）。',
      'ノートPCからミニPCへ、手順書とリハーサルを用意して移行。DBのアカウント整理、パスワードログイン無効化、管理用ポートをサーバー内部（localhost）だけに限定、ルーターのDMZ廃止を同時に行った。',
    ],
    result: [
      '本番移行の停止時間は約5分（計画は15〜20分）。',
      '自作アプリ3つ＋このサイトを運用中。バックエンドの自動テストは98件（2026-12-09時点）。',
      '外部から届く入口を、必要なポートの転送だけに絞った。',
    ],
    stack: ['Node.js (Express)', 'MySQL', 'React + Vite', 'Docker', 'Nginx Proxy Manager', 'Cloudflare', 'GitHub Actions（セルフホストランナー）'],
    repoUrl: 'https://github.com/seyounnngg/devops-hub',
    siteUrl: 'https://hgu.app',
  },
  {
    id: 'f1-infra',
    title: 'F1 自宅サーバーのインフラ',
    summary: 'ミニPC 1台（Ubuntu Server）の構成をAnsibleでコード化し、オフサイトバックアップと監視を追加。',
    problem: [
      'サーバーの設定は手順書にしかなく、同じ環境をもう一度作れる保証がなかった。',
      'バックアップがサーバーと同じディスクにしかなく、ディスク故障や紛失に耐えられなかった。',
      'CPU・メモリ・サイトの応答を後から振り返る手段がなかった。',
    ],
    did: [
      'Ansibleで11ロール（base, network, ssh, firewall, fail2ban, updates, docker, backups, status, services, monitoring）を作成。本番サーバーには --check --diff しか実行できない安全装置を入れ、実適用は使い捨てのsystemdコンテナで試験。',
      'restic（サーバー側で暗号化）→ Cloudflare R2 へ毎日バックアップ。保持は日7・週4・月6。月1回、自動で復元して原本とsha256を比較する復元テスト。',
      'Prometheus・node_exporter・cAdvisor・blackbox_exporter・Grafanaで監視。監視コンテナにはDockerソケットを渡さない構成にした。',
      'fail2banにBAN時間の段階的延長とrecidive（再犯者の長期BAN）を追加。',
    ],
    result: [
      '本番サーバーとコードの差分0（ansible --check: ok=84, changed=0）。試験環境では再適用・check ともに changed=0。',
      '初回バックアップ 207.9MB を1分54秒でアップロード。復元テストで106/106ファイルが原本と一致。バケット内に平文の秘密値0件を確認。',
      '監視5コンテナの実使用メモリ約300MiB（上限896MiB）、保持15日。',
    ],
    stack: ['Ansible', 'Ubuntu Server', 'Docker', 'restic', 'Cloudflare R2', 'Prometheus', 'Grafana', 'ufw', 'fail2ban', 'systemd timer'],
  },
  {
    id: 'inbox-bot',
    title: 'inbox-bot — Telegramの個人アシスタント',
    summary: 'チャットに送るだけで、リマインダー・メモ・リンク・音声を自動で振り分けるボット。AIはすべて自宅サーバー上で動かしている。',
    problem: [
      'リマインダー・メモ・あとで読むリンクを、チャット1か所に送るだけで整理したかった。',
      '外部のAI APIを使わず、自宅サーバーの資源だけで要約や音声認識をしたかった。',
    ],
    did: [
      'FastAPI + SQLite。時刻の解析はルールが先で、読めない表現だけローカルLLM（Ollama）に聞く。小さいモデルが曜日を間違えるため、60日分の日付表を渡して選ばせる。',
      'リンク要約では、原文にない数字を含む行を丸ごと削除して、数字の捏造を防ぐ。',
      '音声メッセージは自前で立てた faster-whisper サーバーで文字起こし。',
      '/server でサーバー状態の要約と異常通知。ボットにはDockerソケットもホスト権限も渡さず、ホストのタイマーが書くファイルを読むだけにした。',
      '受信Webhookは使わずロングポーリングのみ（公開エンドポイント不要）。',
    ],
    result: [
      '自動テスト158件。',
      '音声8.9秒を4.2秒で文字起こし。LLMの応答はウォーム時5.7秒。',
      '/graph（24時間のCPU・メモリ・応答時間のPNG）生成時の最大メモリ 91.5MiB / 上限512MiB。',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'Ollama', 'faster-whisper', 'Telegram Bot API', 'DevOps Hub でデプロイ'],
    repoUrl: 'https://github.com/seyounnngg/inbox-bot',
  },
  {
    id: 'study',
    title: 'study — PDF資料の学習アプリ',
    summary: '授業の講義資料PDFを、ページごとの韓国語訳（韓国語の資料は整理）・やさしい説明・概念カード・AIチューターで読めるようにする個人用Webアプリ。DevOps Hubで運用している。',
    problem: [
      '専攻・教養の講義資料を、英語の資料は韓国語に訳し、韓国語の資料は整理して、どちらもページごとのやさしい説明付きで読みたかった。',
      '無料枠のAPIキーには上限があり、1つの機能が使いすぎると他の機能まで止まってしまう。',
    ],
    did: [
      'PDFからページごとにテキストを取り出し、翻訳・やさしい説明・概念カードを生成。AIチューターは表示中のページを踏まえて答え、画像の添付と複数のチャットに対応。',
      'AIはGemini中心。機能ごとに別のキー（各3本）を順番に使い、ある機能のキーがすべて失敗したら、他の機能の正常で一番使われていないキーで代わりに処理。混雑（503）のときだけ指数バックオフで再試行し、キーごとの状態を画面に表示。',
      '再起動後に翻訳を途中から再開、長い文書の概念は分割して生成。数式（LaTeX）表示、ライブラリ全体の検索、Markdown・PDFへの書き出し、ホーム画面への追加に対応。',
      'DevOps Hubで公開し、パスワードで保護。データはボリュームに保存。',
    ],
    result: [
      '2026年度2学期の授業で毎週使用（本人の利用）。',
      '2026年9月1日〜11月14日に、マージを除いて70コミットで機能を追加。',
      'サーバー移行のとき、文書20件・ファイル117個をsha256で照合し、欠けなく移した。',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'react-pdf', 'KaTeX', 'DevOps Hub でデプロイ'],
    repoUrl: 'https://github.com/seyounnngg/study-app',
  },
];

const ko: Project[] = [
  {
    id: 'devops-hub',
    title: 'DevOps Hub — 직접 만든 PaaS',
    summary: 'GitHub 저장소를 고르기만 하면 빌드부터 HTTPS 서브도메인 공개까지 자동으로 해 주는 배포 플랫폼.',
    problem: [
      '앱을 공개하려면 Dockerfile·컨테이너·리버스 프록시·인증서를 각각 준비해야 한다. 이걸 push 한 번으로 끝내고 싶었다.',
      '처음 돌리던 옛 노트북은 SSH가 인터넷에 노출돼 있었고, 외부 로그인 실패가 1,868건 기록돼 있었다.',
    ],
    did: [
      'GitHub OAuth 로그인 → 저장소 선택 → 프레임워크 자동 판별 → Dockerfile 자동 생성(템플릿 12개) → 빌드 → 컨테이너 실행 → Nginx Proxy Manager API로 서브도메인과 Let’s Encrypt 인증서 설정까지 자동화.',
      'push 웹훅으로 자동 재배포. 새 컨테이너가 뜬 뒤 포트를 바꾸는 무중단 배포, 프로젝트 단위 잠금(동시 실행은 409), 삭제 시 프록시·인증서·DB 기록 정리를 구현.',
      '쓸 수 있는 GitHub 계정을 허용 목록으로 제한(목록이 비면 아무도 못 들어오는 fail-closed).',
      '노트북에서 미니 PC로 런북과 리허설을 준비해 이전. DB 계정 정리, 비밀번호 로그인 끄기, 관리용 포트를 서버 내부(localhost)로 한정, 공유기 DMZ 폐지를 함께 진행.',
    ],
    result: [
      '실제 전환 중단 시간 약 5분(계획 15~20분).',
      '직접 만든 앱 3개 + 이 사이트를 운영 중. 백엔드 자동 테스트 98개(2026-12-09 기준).',
      '외부에서 닿는 입구를 필요한 포트 포워딩만으로 줄였다.',
    ],
    stack: ['Node.js (Express)', 'MySQL', 'React + Vite', 'Docker', 'Nginx Proxy Manager', 'Cloudflare', 'GitHub Actions (셀프 호스트 러너)'],
    repoUrl: 'https://github.com/seyounnngg/devops-hub',
    siteUrl: 'https://hgu.app',
  },
  {
    id: 'f1-infra',
    title: 'F1 홈서버 인프라',
    summary: '미니 PC 1대(Ubuntu Server)의 구성을 Ansible로 코드화하고 서버 밖 백업과 모니터링을 추가.',
    problem: [
      '서버 설정이 런북에만 있어 같은 환경을 다시 만들 수 있다는 보장이 없었다.',
      '백업이 서버와 같은 디스크에만 있어 디스크 고장·분실에 대비가 안 됐다.',
      'CPU·메모리·사이트 응답을 나중에 돌아볼 방법이 없었다.',
    ],
    did: [
      'Ansible 역할 11개(base, network, ssh, firewall, fail2ban, updates, docker, backups, status, services, monitoring) 작성. 운영 서버에는 --check --diff만 돌릴 수 있게 안전장치를 두고, 실제 적용은 일회용 systemd 컨테이너에서 시험.',
      'restic(서버에서 암호화) → Cloudflare R2로 매일 백업. 보관 일 7·주 4·월 6. 매월 자동으로 복원해 원본과 sha256을 비교하는 복원 시험.',
      'Prometheus·node_exporter·cAdvisor·blackbox_exporter·Grafana로 모니터링. 모니터링 컨테이너에 Docker 소켓을 주지 않는 구성.',
      'fail2ban에 차단 시간 단계적 증가와 recidive(재범 장기 차단) 추가.',
    ],
    result: [
      '운영 서버와 코드의 차이 0(ansible --check: ok=84, changed=0). 시험 환경에서 재적용·check 모두 changed=0.',
      '첫 백업 207.9MB를 1분 54초에 업로드. 복원 시험에서 106/106 파일이 원본과 일치. 버킷 안 평문 비밀값 0건 확인.',
      '모니터링 컨테이너 5개 실사용 메모리 약 300MiB(제한 896MiB), 보관 15일.',
    ],
    stack: ['Ansible', 'Ubuntu Server', 'Docker', 'restic', 'Cloudflare R2', 'Prometheus', 'Grafana', 'ufw', 'fail2ban', 'systemd timer'],
  },
  {
    id: 'inbox-bot',
    title: 'inbox-bot — 텔레그램 개인 비서',
    summary: '채팅으로 보내기만 하면 리마인더·메모·링크·음성을 알아서 나눠 주는 봇. AI는 모두 홈서버에서 돌린다.',
    problem: [
      '리마인더·메모·나중에 읽을 링크를 채팅 한 곳에 보내기만 해서 정리하고 싶었다.',
      '외부 AI API 없이 홈서버 자원만으로 요약과 음성 인식을 하고 싶었다.',
    ],
    did: [
      'FastAPI + SQLite. 시간 해석은 규칙이 먼저 하고, 못 읽은 표현만 로컬 LLM(Ollama)에 묻는다. 작은 모델이 요일을 자주 틀려서 60일치 날짜표를 주고 고르게 했다.',
      '링크 요약에서 원문에 없는 숫자가 들어간 줄은 통째로 빼서 숫자 지어내기를 막는다.',
      '음성 메시지는 직접 띄운 faster-whisper 서버로 받아쓴다.',
      '/server로 서버 상태 요약과 이상 알림. 봇에는 Docker 소켓도 호스트 권한도 주지 않고, 호스트 타이머가 쓰는 파일만 읽게 했다.',
      '들어오는 웹훅 없이 롱 폴링만 사용(공개 엔드포인트 불필요).',
    ],
    result: [
      '자동 테스트 158개.',
      '8.9초 음성을 4.2초에 받아쓰기. LLM 응답은 웜 상태 5.7초.',
      '/graph(24시간 CPU·메모리·응답 시간 PNG) 생성 때 최대 메모리 91.5MiB / 제한 512MiB.',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'Ollama', 'faster-whisper', 'Telegram Bot API', 'DevOps Hub로 배포'],
    repoUrl: 'https://github.com/seyounnngg/inbox-bot',
  },
  {
    id: 'study',
    title: 'study — PDF 자료 공부 앱',
    summary: '수업 강의자료 PDF를 페이지별 한국어 번역(한국어 자료는 정리)·쉬운 설명·개념 카드·AI 튜터로 읽을 수 있게 해 주는 개인용 웹앱. DevOps Hub로 운영 중.',
    problem: [
      '전공·교양 강의자료를, 영어 자료는 한국어로 번역하고 한국어 자료는 정리해서, 둘 다 페이지별 쉬운 설명과 함께 읽고 싶었다.',
      '무료 등급 API 키에는 한도가 있어서, 한 기능이 많이 쓰면 다른 기능까지 멈춘다.',
    ],
    did: [
      'PDF에서 페이지별로 텍스트를 뽑아 번역·쉬운 설명·개념 카드를 생성. AI 튜터는 보고 있는 페이지를 알고 답하고, 이미지 첨부와 여러 채팅방을 지원.',
      'AI는 Gemini 중심. 기능마다 다른 키(각 3개)를 돌아가며 쓰고, 한 기능의 키가 모두 실패하면 다른 기능의 정상 키 중 가장 덜 쓴 키로 대신 처리. 혼잡(503)일 때만 지수 백오프로 재시도하고, 키별 상태를 화면에 표시.',
      '재시작 후 번역 이어하기, 긴 문서의 개념은 나눠서 생성. 수식(LaTeX) 표시, 자료실 전체 검색, 마크다운·PDF 내보내기, 홈 화면에 추가 지원.',
      'DevOps Hub로 공개하고 비밀번호로 보호. 데이터는 볼륨에 저장.',
    ],
    result: [
      '2026년 2학기 수업에서 매주 사용(본인 사용).',
      '2026년 9월 1일~11월 14일, 머지 제외 70개 커밋으로 기능 추가.',
      '서버 이전 때 문서 20개·파일 117개를 sha256으로 대조해 빠짐없이 옮겼다.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'react-pdf', 'KaTeX', 'DevOps Hub로 배포'],
    repoUrl: 'https://github.com/seyounnngg/study-app',
  },
];

const byLang: Record<Lang, Project[]> = { ja, ko };

export function getProjects(lang: Lang): Project[] {
  return byLang[lang];
}
