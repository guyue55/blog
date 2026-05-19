export type SocialLink = {
  label: string;
  href: string;
  type: 'github' | 'email' | 'rss' | 'website' | 'custom';
  enabled: boolean;
};

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/guyue55',
    type: 'github',
    enabled: true,
  },
  {
    label: 'Email',
    href: 'mailto:a1724246050@gmail.com',
    type: 'email',
    enabled: true,
  },
  {
    label: 'RSS',
    href: '/rss.xml',
    type: 'rss',
    enabled: true,
  },
];
