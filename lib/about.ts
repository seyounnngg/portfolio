import type { Lang } from './i18n';

// An empty list shows "準備中 / 준비 중" on the page.
export type Entry = { period: string; text: string };

export type About = {
  education: Entry[];
  certifications: Entry[];
  languages: Entry[];
  skills: { group: string; items: string[] }[];
};

const ja: About = {
  education: [
    {
      period: '2020.03 – 2028.02（卒業予定）',
      text: '韓東大学校（Handong Global University）AI・コンピュータ電子工学部 AIコンピュータ工学科',
    },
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
    },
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
