import { Code2, Sparkles, FolderKanban, Lightbulb, TerminalSquare, Compass } from 'lucide-react';

export function iconForRoute(route: string) {
  if (route.includes('/ai-lab')) return Sparkles;
  if (route.includes('/projects')) return FolderKanban;
  if (route.includes('/ideas')) return Lightbulb;
  if (route.includes('/uses')) return TerminalSquare;
  if (route.includes('/now')) return Compass;
  return Code2;
}

export function typeForRoute(route: string) {
  if (route.includes('/ai-lab')) return 'AI 实验';
  if (route.includes('/projects')) return '项目';
  if (route.includes('/ideas')) return '灵感';
  if (route.includes('/life')) return '生活';
  if (route.includes('/reviews')) return '产品复盘';
  if (route.includes('/docs')) return '技术文档';
  return '页面';
}
