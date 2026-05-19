export type ContentStatusKey = 'seed' | 'sprout' | 'growing' | 'evergreen' | 'archived';

export const statusConfig: Record<string, {
  label: string;
  description: string;
  tone: 'default' | 'blue' | 'purple' | 'warm' | 'green';
}> = {
  seed: {
    label: '种子',
    description: '刚出现的想法，还很小，但值得保存。',
    tone: 'warm',
  },
  sprout: {
    label: '发芽',
    description: '开始整理，有了初步结构和方向。',
    tone: 'green',
  },
  growing: {
    label: '生长中',
    description: '持续更新，正在被实践和补充。',
    tone: 'blue',
  },
  evergreen: {
    label: '常青',
    description: '长期有效，可以反复引用和复用。',
    tone: 'purple',
  },
  archived: {
    label: '归档',
    description: '阶段性完成或暂时不再更新。',
    tone: 'default',
  },
};
