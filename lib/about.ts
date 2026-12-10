import type { Lang } from './i18n';

// Unknown items stay empty and the page shows "準備中 / 준비 중".
export type Entry = { period: string; text: string };

export type About = {
  education: Entry[];
  certifications: Entry[];
  skills: { group: string; items: string[] }[];
};

const ja: About = {
  education: [],
  certifications: [{ period: '', text: '日本語能力試験（JLPT）N1' }],
  skills: [
    { group: 'インフラ・運用', items: ['Linux（Ubuntu Server）', 'Docker', 'Ansible', 'Nginx Proxy Manager', 'ufw / fail2ban', 'systemd'] },
    { group: 'クラウド・ネットワーク', items: ['Cloudflare（DNS・R2）', 'Let’s Encrypt'] },
    { group: '監視・バックアップ', items: ['Prometheus', 'Grafana', 'restic'] },
    { group: 'CI/CD', items: ['GitHub Actions（セルフホストランナー）', 'Webhook 自動デプロイ'] },
    { group: '開発', items: ['Node.js（Express）', 'Python（FastAPI）', 'React', 'Next.js', 'MySQL', 'SQLite'] },
  ],
};

const ko: About = {
  education: [],
  certifications: [{ period: '', text: '일본어능력시험(JLPT) N1' }],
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
