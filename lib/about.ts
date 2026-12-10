import type { Lang } from './i18n';

// An empty list shows "準備中 / 준비 중" on the page.
// `note` is an optional second line under the text.
export type Entry = { period: string; text: string; note?: string };

export type About = {
  education: Entry[];
  career: Entry[];
  certifications: Entry[];
  languages: Entry[];
  skills: { group: string; items: string[] }[];
};

const ja: About = {
  education: [
    {
      period: '2020.03 – 2028.02（卒業予定）',
      text: '韓東大学校（Handong Global University）AI・コンピュータ電子工学部 AIコンピュータ工学科',
      note: '※兵役・ワーキングホリデーのため休学期間あり',
    },
    { period: '2025.09 – 2026.02', text: '青山学院大学（日本）交換留学' },
  ],
  career: [
    {
      period: '2022.03 – 2023.11',
      text: '大韓民国陸軍にて兵役（通信兵）',
      note: 'うち2022年11月から8か月間、国連南スーダン共和国ミッション（UNMISS）韓国軍ハンビッ部隊の一員として南スーダンに派遣。部隊の通信運用を担当',
    },
    { period: '2023.12 – 2024.05', text: 'オーストラリアにてワーキングホリデー', note: 'メキシカンレストランでホールスタッフ（Front of House）として勤務し、英語での接客を経験' },
  ],
  certifications: [
    { period: '2026.01', text: 'AWS Certified Cloud Practitioner' },
    { period: '2026.09', text: 'G検定（JDLA Deep Learning for GENERAL）' },
    { period: '2026.12', text: '日本語能力試験（JLPT）N1' },
  ],
  languages: [
    { period: '', text: '韓国語 — ネイティブ' },
    { period: '', text: '日本語 — ビジネスレベル（JLPT N1）' },
    { period: '', text: '英語 — IELTS 6.0' },
  ],
  skills: [
    { group: 'インフラ・運用', items: ['Linux（Ubuntu Server）', 'Docker', 'Ansible', 'Nginx Proxy Manager', 'ufw / fail2ban', 'systemd'] },
    { group: 'クラウド・ネットワーク', items: ['Cloudflare（DNS・R2）', 'Let’s Encrypt'] },
    { group: '監視・バックアップ', items: ['Prometheus', 'Grafana', 'restic'] },
    { group: 'CI/CD', items: ['GitHub Actions（セルフホストランナー）', 'Webhook 自動デプロイ'] },
    { group: '開発', items: ['Node.js（Express）', 'Python（FastAPI）', 'React', 'Next.js', 'MySQL', 'SQLite'] },
  ],
};

const ko: About = {
  education: [
    {
      period: '2020.03 – 2028.02 (졸업 예정)',
      text: '한동대학교 (Handong Global University) AI컴퓨터전자공학부 AI컴퓨터공학과',
      note: '※병역·워킹홀리데이로 휴학 기간 있음',
    },
    { period: '2025.09 – 2026.02', text: '아오야마가쿠인대학(일본) 교환학생' },
  ],
  career: [
    {
      period: '2022.03 – 2023.11',
      text: '대한민국 육군 병역(통신병)',
      note: '그중 2022년 11월부터 8개월간 유엔 남수단 임무단(UNMISS) 한빛부대로 남수단 파병. 부대 통신 운용 담당',
    },
    { period: '2023.12 – 2024.05', text: '호주 워킹홀리데이', note: '멕시칸 레스토랑에서 홀 스태프(Front of House)로 근무하며 영어로 고객 응대' },
  ],
  certifications: [
    { period: '2026.01', text: 'AWS Certified Cloud Practitioner' },
    { period: '2026.09', text: 'G검정 (JDLA Deep Learning for GENERAL)' },
    { period: '2026.12', text: '일본어능력시험(JLPT) N1' },
  ],
  languages: [
    { period: '', text: '한국어 — 모국어' },
    { period: '', text: '일본어 — 비즈니스 수준 (JLPT N1)' },
    { period: '', text: '영어 — IELTS 6.0' },
  ],
  skills: [
    { group: '인프라·운영', items: ['Linux (Ubuntu Server)', 'Docker', 'Ansible', 'Nginx Proxy Manager', 'ufw / fail2ban', 'systemd'] },
    { group: '클라우드·네트워크', items: ['Cloudflare (DNS·R2)', 'Let’s Encrypt'] },
    { group: '모니터링·백업', items: ['Prometheus', 'Grafana', 'restic'] },
    { group: 'CI/CD', items: ['GitHub Actions (셀프 호스트 러너)', '웹훅 자동 배포'] },
    { group: '개발', items: ['Node.js (Express)', 'Python (FastAPI)', 'React', 'Next.js', 'MySQL', 'SQLite'] },
  ],
};

const byLang: Record<Lang, About> = { ja, ko };

export function getAbout(lang: Lang): About {
  return byLang[lang];
}
