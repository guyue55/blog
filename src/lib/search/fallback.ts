import { Code2, Sparkles, FolderKanban, Lightbulb, TerminalSquare, Compass } from 'lucide-react';
import { projectConfig } from '../../config/project';

export const fallbackSearchItems = [
  { type: '技术文档', title: 'Mac 上 Docker 删除镜像后为什么没有释放磁盘空间', route: '/docs/docker-mac-space', icon: Code2 },
  { type: 'AI 实验', title: '飞书 MCP 如何接入 ADK Agent', route: '/ai-lab/feishu-mcp-adk', icon: Sparkles },
  { type: '项目', title: '古月居：AI 时代的个人创作操作系统', route: projectConfig.href, icon: FolderKanban },
  { type: '灵感', title: '博客应该是个人创作操作系统', route: '/ideas/blog-as-creative-os', icon: Lightbulb },
  { type: '页面', title: '我的工具箱', route: '/uses', icon: TerminalSquare },
  { type: '页面', title: '现在在做什么', route: '/now', icon: Compass },
];

export function filterFallbackSearch(query: string) {
  const normalized = query.trim().toLowerCase();
  return normalized
    ? fallbackSearchItems.filter((item) => `${item.type} ${item.title} ${item.route}`.toLowerCase().includes(normalized))
    : fallbackSearchItems;
}
