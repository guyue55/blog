export const introConfig = {
  enabled: true,
  /**
   * session: 每个浏览器会话只显示一次
   * once: 使用 localStorage，用户首次访问后长期不再显示
   * always: 每次打开都显示，主要用于调试
   */
  mode: 'session',
  storageKey: 'guyue:intro:v1',
  durationMs: 2400,
  minVisibleMs: 900,
  title: '古月居',
  subtitle: '一半放代码，一半放月光。',
  skipLabel: '跳过',
} as const;

export type IntroConfig = typeof introConfig;
